import { useEffect, useMemo, useRef, useState, lazy, Suspense } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Box,
  ChevronDown,
  Check,
  CheckCheck,
  Command as CommandIcon,
  Compass,
  Download,
  Expand,
  Eye,
  FilePlus2,
  Layers3,
  Leaf,
  LayoutGrid,
  LayoutPanelLeft,
  Loader2,
  MousePointer2,
  Plus,
  Redo2,
  Ruler,
  Search,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  Undo2,
  Upload,
  X,
  History,
  Table2,
  User,
  MoveHorizontal,
} from "lucide-react";
import {
  CommandBus,
  emptyProject,
  createLayout,
  ProjectSchema,
  ProgramSchema,
  siteBounds,
  toMetres,
  fromMetres,
  parseBrief,
  clearArea,
  length,
  QuantityEngine,
  cost,
  habitability,
  circulation,
  suggestions,
  disciplines,
  autonomyLabels,
  type Project,
  type Command,
  type Suggestion,
  type OptimizationResult,
  type Candidate,
  type Rates,
} from "@craftman/core";
import { Plan } from "./Plan";
import {
  signed,
  Metric,
  Modal,
  ProjectDialog,
  RatesForm,
  AccountForm,
  CommandSearch,
  Pareto,
} from "./StudioPanels";
const Model3D = lazy(() =>
  import("./Model3D").then((m) => ({ default: m.Model3D })),
);
const STORAGE = "craftman.workspace.v1";
const PROJECT_PREFIX = "craftman.project.";
function localProjects(): { id: string; name: string }[] {
  try {
    return Object.keys(localStorage)
      .filter((k) => k.startsWith(PROJECT_PREFIX))
      .flatMap((k) => {
        try {
          const p = ProjectSchema.parse(
            JSON.parse(localStorage.getItem(k)!).project,
          );
          return [{ id: p.id, name: p.name }];
        } catch {
          return [];
        }
      });
  } catch {
    return [];
  }
}
function load() {
  try {
    const raw = localStorage.getItem(STORAGE);
    if (raw) {
      const saved = JSON.parse(raw),
        bus = new CommandBus(ProjectSchema.parse(saved.project));
      if (Array.isArray(saved.events))
        bus.events.push(...saved.events.slice(0, 250));
      return bus;
    }
  } catch {
    /* A malformed local document never enters the model. */
  }
  const p = emptyProject();
  p.building = createLayout(p, [1, 1, 0.5, 0.5, 0.5, 0.55]);
  return new CommandBus(p);
}
function download(name: string, content: string, type = "application/json") {
  const url = URL.createObjectURL(new Blob([content], { type })),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const fmt = (n: number) =>
  n.toLocaleString(undefined, { maximumFractionDigits: 1 });
type Tab =
  | "studio"
  | "alternatives"
  | "quantities"
  | "intelligence"
  | "history";
export function App() {
  const busRef = useRef<CommandBus | null>(null);
  if (!busRef.current) busRef.current = load();
  const bus = busRef.current;
  const [project, setProject] = useState(bus.project),
    [tab, setTab] = useState<Tab>("studio"),
    [view, setView] = useState<"2d" | "3d" | "split">("split"),
    [selected, setSelected] = useState("living"),
    [setup, setSetup] = useState(false),
    [settings, setSettings] = useState(false),
    [account, setAccount] = useState(false),
    [search, setSearch] = useState(false),
    [toast, setToast] = useState(""),
    [saveError, setSaveError] = useState(""),
    [busy, setBusy] = useState(false),
    [result, setResult] = useState<OptimizationResult | null>(null),
    [previewId, setPreviewId] = useState<string | null>(null),
    [rejected, setRejected] = useState<string[]>([]),
    [selectedCandidate, setSelectedCandidate] = useState(""),
    [session, setSession] = useState<{ email: string } | null>(null),
    [serverRevision, setServerRevision] = useState<number | null>(null),
    [cloudProjects, setCloudProjects] = useState<
      { id: string; name: string }[]
    >([]);
  const worker = useRef<Worker | null>(null),
    generation = useRef(0),
    file = useRef<HTMLInputElement>(null),
    quantitiesEngine = useRef(new QuantityEngine());
  const q = useMemo(() => quantitiesEngine.current.compute(project), [project]),
    hab = useMemo(() => habitability(project), [project]),
    circ = useMemo(() => circulation(project), [project]);
  const cards = useMemo(
    () => suggestions(project).filter((s) => !rejected.includes(s.id)),
    [project, rejected],
  );
  const activePreview =
    cards.find((s) => s.id === previewId) ??
    cards.find((s) => project.autonomy[s.discipline] === 3);
  const ghost = useMemo(() => {
    if (!activePreview) return;
    try {
      return new CommandBus(project).execute(activePreview.command);
    } catch {
      return;
    }
  }, [activePreview, project]);
  const room = project.building.rooms.find((r) => r.id === selected),
    wall = project.building.walls.find((w) => w.id === selected),
    opening = project.building.openings.find((o) => o.id === selected);
  function notify(message: string) {
    setToast(message);
  }
  function refresh() {
    setProject({ ...bus.project });
  }
  function execute(command: Command, automatic = false) {
    try {
      bus.execute(command, automatic);
      refresh();
      setPreviewId(null);
      notify(
        `${command.action.type.replaceAll("_", " ").toLowerCase()} · revision ${bus.project.revision}`,
      );
    } catch (e) {
      notify((e as Error).message);
    }
  }
  function run(action: Command["action"], reason: string) {
    execute({ revision: project.revision, actor: "user", reason, action });
  }
  function history(direction: "undo" | "redo") {
    bus[direction]();
    refresh();
    setPreviewId(null);
  }
  function replaceProject(p: Project) {
    worker.current?.terminate();
    generation.current++;
    setBusy(false);
    const next = new CommandBus(p);
    busRef.current = next;
    setProject(next.project);
    setResult(null);
    setSelected("living");
    setServerRevision(null);
    setRejected([]);
    setPreviewId(null);
  }
  function generate(p: Project) {
    worker.current?.terminate();
    const token = ++generation.current;
    const w = new Worker(new URL("./optimizer.worker.ts", import.meta.url), {
      type: "module",
    });
    worker.current = w;
    setBusy(true);
    w.onmessage = (e) => {
      if (token !== generation.current) return;
      setBusy(false);
      w.terminate();
      if (
        busRef.current!.project.id !== p.id ||
        busRef.current!.project.revision !== p.revision
      ) {
        notify("The model changed during optimization. Run a fresh search.");
        return;
      }
      if (e.data.error) {
        notify(e.data.error);
        return;
      }
      setResult(e.data.result);
      setTab("alternatives");
      notify(
        `${e.data.result.feasible} feasible evaluations · ${e.data.result.archive.length} Pareto alternatives`,
      );
    };
    w.onerror = () => {
      if (token === generation.current) {
        setBusy(false);
        notify("Optimization worker failed. Your current model is unchanged.");
      }
      w.terminate();
    };
    w.postMessage(p);
  }
  useEffect(() => () => worker.current?.terminate(), []);
  useEffect(() => {
    try {
      const saved = JSON.stringify({
        project,
        events: busRef.current!.events.slice(0, 250),
      });
      localStorage.setItem(PROJECT_PREFIX + project.id, saved);
      localStorage.setItem(STORAGE, saved);
      setSaveError("");
    } catch {
      setSaveError(
        "Local storage is unavailable or full. Export your project to keep this work.",
      );
    }
  }, [project]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 6500);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    const auto = cards.find(
      (s) =>
        s.safe &&
        (project.autonomy[s.discipline] === 4 ||
          (project.autonomy[s.discipline] === 5 &&
            project.delegated.includes(s.discipline))),
    );
    if (auto) {
      const t = setTimeout(() => execute(auto.command, true), 800);
      return () => clearTimeout(t);
    }
  }, [project, cards]);
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearch((v) => !v);
      }
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        e.preventDefault();
        history(e.shiftKey ? "redo" : "undo");
      }
      if (e.key === "Escape") {
        setPreviewId(null);
        setSearch(false);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  });
  useEffect(() => {
    fetch("/api/v1/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.email) setSession(data);
      })
      .catch(() => {});
  }, []);
  async function sync() {
    try {
      const r = await fetch(`/api/v1/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expectedRevision: serverRevision,
          project,
          events: bus.events.slice(0, 250),
        }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error ?? "Save failed");
      setServerRevision(data.revision);
      notify("Saved to your account.");
    } catch (e) {
      notify(`Account save failed: ${(e as Error).message}`);
    }
  }
  function openLocal(id: string) {
    try {
      const saved = JSON.parse(localStorage.getItem(PROJECT_PREFIX + id)!);
      replaceProject(ProjectSchema.parse(saved.project));
      if (Array.isArray(saved.events))
        busRef.current!.events.push(...saved.events);
      setAccount(false);
      notify("Local project opened.");
    } catch {
      notify("This saved project could not be validated.");
    }
  }
  async function listCloud() {
    try {
      const r = await fetch("/api/v1/projects");
      if (!r.ok) throw new Error("Sign in to load account projects.");
      setCloudProjects(await r.json());
      setAccount(true);
    } catch (e) {
      notify((e as Error).message);
    }
  }
  async function openCloud(id: string) {
    try {
      const r = await fetch(`/api/v1/projects/${id}`);
      if (!r.ok) throw new Error("Project unavailable");
      const data = await r.json();
      replaceProject(ProjectSchema.parse(data.project));
      setServerRevision(data.project.revision);
      if (Array.isArray(data.events))
        busRef.current!.events.push(...data.events);
      setAccount(false);
      notify("Account project opened.");
    } catch (e) {
      notify((e as Error).message);
    }
  }
  async function importProject(f: File) {
    try {
      if (f.size > 2_000_000)
        throw new Error("Project imports are limited to 2 MB.");
      const data = JSON.parse(await f.text());
      replaceProject(ProjectSchema.parse(data));
      notify("Semantic project imported and validated.");
    } catch (e) {
      notify(`Import rejected: ${(e as Error).message}`);
    }
  }
  function applyCandidate(c: Candidate) {
    run(
      { type: "APPLY_LAYOUT", building: c.building },
      `Select alternative ${c.id}: ${c.objectives.usableArea.toFixed(1)} m² usable area`,
    );
    setSelectedCandidate(c.id);
    setTab("studio");
  }
  const totalCost = cost(project, q);
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => e.preventDefault()}>
          <span className="brand-icon">
            <Layers3 size={22} />
          </span>
          craftman<span className="brand-period">.</span>
        </a>
        <div className="project-crumb">
          <span className="crumb-divider">/</span>
          <button onClick={() => setSetup(true)}>
            {project.name}
            <ChevronDown size={13} />
          </button>
          <span className="concept-badge">CONCEPT</span>
        </div>
        <div className="top-actions">
          <span className="saved">
            <span className={saveError ? "dot warning" : "dot"} />
            {saveError ? "Export to save" : "Saved on this device"}
          </span>
          <button
            className="icon-button"
            title="Undo (⌘Z)"
            aria-label="Undo"
            disabled={!bus.canUndo}
            onClick={() => history("undo")}
          >
            <Undo2 size={17} />
          </button>
          <button
            className="icon-button"
            title="Redo"
            aria-label="Redo"
            disabled={!bus.canRedo}
            onClick={() => history("redo")}
          >
            <Redo2 size={17} />
          </button>
          <button
            className="button subtle export"
            onClick={() =>
              download(
                `${project.name}.craftman.json`,
                JSON.stringify(project, null, 2),
              )
            }
          >
            <Download size={15} />
            Export
          </button>
          <button
            className="avatar"
            aria-label="Account"
            onClick={() => (session ? listCloud() : setAccount(true))}
          >
            {session ? session.email[0].toUpperCase() : <User size={17} />}
          </button>
        </div>
      </header>
      <nav className="rail" aria-label="Workspace navigation">
        <div>
          {(
            [
              { id: "studio", icon: LayoutPanelLeft, label: "Design studio" },
              { id: "alternatives", icon: LayoutGrid, label: "Alternatives" },
              { id: "quantities", icon: Table2, label: "Quantities" },
              {
                id: "intelligence",
                icon: Sparkles,
                label: "Design intelligence",
              },
              { id: "history", icon: History, label: "Design history" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              className={`rail-button ${tab === item.id ? "active" : ""}`}
              onClick={() => setTab(item.id)}
              title={item.label}
              aria-label={item.label}
            >
              <item.icon size={20} />
            </button>
          ))}
        </div>
        <div>
          <button
            className="rail-button"
            aria-label="Command search"
            title="Command search (⌘K)"
            onClick={() => setSearch(true)}
          >
            <Search size={19} />
          </button>
          <button
            className="rail-button"
            aria-label="Autonomy settings"
            title="Autonomy settings"
            onClick={() => setSettings(true)}
          >
            <Settings2 size={20} />
          </button>
          <div className="rail-mark">C</div>
        </div>
      </nav>
      <aside className="left-panel">
        <div className="eyebrow">YOUR WORKSPACE</div>
        <h2>A place to take shape.</h2>
        <p className="muted workspace-sub">
          From possibility to a considered home.
        </p>
        <div className="project-location">
          <Compass size={15} />
          {project.location || "Location not specified"}
        </div>
        <div className="panel-divider" />
        <div className="section-label">
          PROJECT{" "}
          <button
            aria-label="Edit project brief"
            onClick={() => setSetup(true)}
          >
            <SlidersHorizontal size={14} />
          </button>
        </div>
        <button className="tree-row selected" onClick={() => setTab("studio")}>
          <Layers3 size={15} />
          Ground floor<span>01</span>
        </button>
        <div className="room-tree">
          {project.building.rooms.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                setSelected(r.id);
                setTab("studio");
              }}
              className={selected === r.id ? "active" : ""}
            >
              <i className={`room-dot ${r.kind}`} />
              {r.name}
              <span>
                {clearArea(r, project.program.wallThickness).toFixed(1)}
              </span>
            </button>
          ))}
        </div>
        <div className="panel-divider" />
        <div className="section-label">
          DESIGN BRIEF <span>{project.program.bedrooms} BED</span>
        </div>
        <p className="brief-text">{project.program.brief}</p>
        <button className="text-link" onClick={() => setSetup(true)}>
          Edit requirements <ArrowUpRight size={14} />
        </button>
        <div className="sidebar-bottom">
          <div className="little-illustration">
            <Compass size={28} />
            <span>
              Good design begins
              <br />
              with better questions.
            </span>
          </div>
          <button
            className="button primary full"
            onClick={() => generate(project)}
            disabled={busy}
          >
            {busy ? (
              <Loader2 className="spin" size={16} />
            ) : (
              <Sparkles size={16} />
            )}{" "}
            {busy ? "Exploring alternatives…" : "Explore alternatives"}
          </button>
          <button
            className="button subtle full new-project"
            onClick={() => setSetup(true)}
          >
            <FilePlus2 size={14} />
            New / edit project
          </button>
        </div>
      </aside>
      <main className="main-workspace">
        <div className="workspace-heading">
          <div>
            <div className="eyebrow">
              {tab === "studio"
                ? "DESIGN STUDIO"
                : tab === "alternatives"
                  ? "EXPLORE POSSIBILITIES"
                  : tab === "quantities"
                    ? "LIVE TAKEOFF"
                    : tab === "history"
                      ? "PROJECT MEMORY"
                      : "CONTEXTUAL INSIGHT"}
            </div>
            <h1>
              {tab === "studio"
                ? "Every line, a little more possibility."
                : tab === "alternatives"
                  ? "Different ways to call it home."
                  : tab === "quantities"
                    ? "Know what your design is made of."
                    : tab === "history"
                      ? "Every decision has a story."
                      : "A thoughtful second pair of eyes."}
            </h1>
          </div>
          <button
            className="icon-button"
            title="Command search"
            aria-label="Search commands"
            onClick={() => setSearch(true)}
          >
            <Search size={18} />
          </button>
        </div>
        {tab === "studio" && (
          <>
            <div className="canvas-toolbar">
              <div className="view-switch">
                {(["2d", "split", "3d"] as const).map((v) => (
                  <button
                    className={view === v ? "active" : ""}
                    key={v}
                    onClick={() => setView(v)}
                  >
                    {v === "2d" ? (
                      <Ruler size={14} />
                    ) : v === "3d" ? (
                      <Box size={14} />
                    ) : (
                      <LayoutPanelLeft size={14} />
                    )}{" "}
                    {v === "split"
                      ? "Split view"
                      : `${v.toUpperCase()} ${v === "2d" ? "plan" : "model"}`}
                  </button>
                ))}
              </div>
              <span className="floor-label">
                Ground floor <ChevronDown size={12} />
              </span>
              <div className="canvas-tool-right">
                <span className="live-tag">
                  <span className="dot" />
                  Live sync
                </span>
                <button
                  className="icon-button"
                  title="Fit plan"
                  aria-label="Fit plan"
                  onClick={() => setView("2d")}
                >
                  <Expand size={15} />
                </button>
              </div>
            </div>
            <div className={`canvases ${view}`}>
              <div className="plan-panel">
                <div className="canvas-title">
                  <span>01 / FLOOR PLAN</span>
                  <span>METRES</span>
                </div>
                <Plan
                  project={project}
                  selected={selected}
                  onSelect={setSelected}
                  onCommand={execute}
                  preview={ghost}
                />
                <div className="plan-footer">
                  <span>
                    <MousePointer2 size={12} /> Select a space · drag a wall
                  </span>
                  <span className="north">↑ N</span>
                </div>
              </div>
              <div className="three-panel">
                <div className="canvas-title">
                  <span>02 / SPATIAL VIEW</span>
                  <span>
                    <Box size={12} /> CONCEPT
                  </span>
                </div>
                <Suspense
                  fallback={
                    <div className="empty-state">
                      <Loader2 className="spin" />
                      Loading spatial view…
                    </div>
                  }
                >
                  <Model3D project={project} />
                </Suspense>
                <div className="model-legend">
                  <span className="dot" />
                  Derived from the same building model
                </div>
              </div>
              {ghost && (
                <div className="preview-banner">
                  <Eye size={15} />
                  Suggestion preview
                  <button
                    onClick={() =>
                      activePreview && execute(activePreview.command)
                    }
                  >
                    Accept change <Check size={14} />
                  </button>
                  <button
                    aria-label="Dismiss preview"
                    onClick={() => {
                      setPreviewId(null);
                      if (
                        activePreview &&
                        project.autonomy[activePreview.discipline] === 3
                      ) {
                        setRejected([...rejected, activePreview.id]);
                      }
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
            <div className="metrics-strip">
              <Metric
                label="CLEAR FLOOR AREA"
                value={fmt(q.floorM2)}
                unit="m²"
              />
              <Metric
                label="USABLE ROOM AREA"
                value={fmt(q.floorM2 * (1 - circ.corridorRatio))}
                unit="m²"
              />
              <Metric
                label="GLAZING / FLOOR"
                value={fmt(q.floorM2 ? (q.glazingM2 / q.floorM2) * 100 : 0)}
                unit="%"
                note="Geometric proxy"
              />
              <Metric
                label="MASONRY VOLUME"
                value={fmt(q.masonryM3)}
                unit="m³"
                note="Preliminary quantity"
              />
            </div>
          </>
        )}
        {tab === "alternatives" && (
          <section className="content-scroll alternatives">
            <div className="content-intro">
              <p>
                Real constraints. Measurable tradeoffs. Choose the balance that
                feels right.
              </p>
              <button
                className="button primary"
                disabled={busy}
                onClick={() => generate(project)}
              >
                {busy ? (
                  <Loader2 className="spin" size={15} />
                ) : (
                  <Sparkles size={15} />
                )}
                Generate alternatives
              </button>
            </div>
            {result ? (
              <>
                <div className="run-meta">
                  <CheckCheck size={15} />
                  {result.feasible} feasible / {result.evaluated} evaluated ·{" "}
                  {result.generations} generations · seed {result.seed} ·{" "}
                  {(result.durationMs / 1000).toFixed(2)} s
                </div>
                <div className="alternative-grid">
                  {result.candidates.map((c, i) => (
                    <article
                      className={`alternative-card ${selectedCandidate === c.id ? "chosen" : ""}`}
                      key={c.id}
                    >
                      <div className="alternative-title">
                        <span>0{i + 1}</span>
                        <h3>
                          {c.objectives.masonry ===
                          Math.min(
                            ...result.archive.map((a) => a.objectives.masonry),
                          )
                            ? "Less material"
                            : c.objectives.usableArea ===
                                Math.max(
                                  ...result.archive.map(
                                    (a) => a.objectives.usableArea,
                                  ),
                                )
                              ? "More usable space"
                              : c.objectives.glazingRatio ===
                                  Math.max(
                                    ...result.archive.map(
                                      (a) => a.objectives.glazingRatio,
                                    ),
                                  )
                                ? "More glazing"
                                : "Another balance"}
                        </h3>
                        {selectedCandidate === c.id && <Check size={16} />}
                      </div>
                      <Plan
                        project={{ ...project, building: c.building }}
                        mini
                      />
                      <div className="alternative-stats">
                        <span>
                          <b>{fmt(c.objectives.usableArea)} m²</b>Usable rooms
                        </span>
                        <span>
                          <b>{fmt(c.objectives.glazingRatio * 100)}%</b>Glazing
                          / floor
                        </span>
                        <span>
                          <b>{fmt(c.objectives.masonry)} m³</b>Masonry
                        </span>
                      </div>
                      <div className="alternative-diff">
                        vs current:{" "}
                        {signed(
                          c.objectives.usableArea -
                            q.floorM2 * (1 - circ.corridorRatio),
                        )}{" "}
                        m² usable · {signed(c.objectives.masonry - q.masonryM3)}{" "}
                        m³ masonry
                      </div>
                      <button
                        className="button subtle full"
                        onClick={() => applyCandidate(c)}
                      >
                        Use this alternative <ArrowUpRight size={15} />
                      </button>
                    </article>
                  ))}
                </div>
                <Pareto result={result} onSelect={applyCandidate} />
                <p className="fine-print">
                  NSGA-II searches feasible rectangular partitions. Glazing
                  ratio is a geometric proxy, not simulated daylight. Material
                  volume is not a complete construction cost.
                </p>
              </>
            ) : (
              <div className="empty-state">
                <LayoutGrid size={42} />
                <h3>One brief. More possibilities.</h3>
                <p>
                  Explore a Pareto set of layouts that satisfy your site and
                  room constraints.
                </p>
              </div>
            )}
          </section>
        )}
        {tab === "quantities" && (
          <section className="content-scroll">
            <div className="content-intro">
              <p>Quantities come directly from semantic geometry.</p>
              <button
                className="button subtle"
                onClick={() =>
                  download(
                    "quantities.csv",
                    `Item,Quantity,Unit\nMasonry,${q.masonryM3},m3\nClear floor,${q.floorM2},m2\nGlazing,${q.glazingM2},m2\nDoor openings,${q.doorM2},m2\n`,
                    "text/csv",
                  )
                }
              >
                Export CSV <Download size={15} />
              </button>
            </div>
            <table>
              <thead>
                <tr>
                  <th>ELEMENT / ASSEMBLY</th>
                  <th>QUANTITY</th>
                  <th>UNIT RATE</th>
                  <th>AMOUNT</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    {
                      key: "masonry",
                      name: "Masonry · net of openings",
                      quantity: q.masonryM3,
                      unit: "m³",
                    },
                    {
                      key: "floor",
                      name: "Floor finish · clear internal area",
                      quantity: q.floorM2,
                      unit: "m²",
                    },
                    {
                      key: "glazing",
                      name: "Window glazing",
                      quantity: q.glazingM2,
                      unit: "m²",
                    },
                  ] as const
                ).map((row) => (
                  <tr key={row.key}>
                    <td>
                      <b>{row.name}</b>
                      <small>
                        {row.key === "masonry"
                          ? "Σ (length × height − openings) × thickness"
                          : row.key === "floor"
                            ? "Σ clear room width × clear room depth"
                            : "Σ window width × height"}
                      </small>
                    </td>
                    <td>
                      {fmt(row.quantity)} {row.unit}
                    </td>
                    <td>
                      {project.rates[row.key] === null
                        ? "Not supplied"
                        : fmt(project.rates[row.key]!)}
                    </td>
                    <td>
                      {project.rates[row.key] === null
                        ? "—"
                        : fmt(row.quantity * project.rates[row.key]!)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="cost-total">
              <span>
                Estimated priced scope{" "}
                <small>
                  Excludes labour, foundations, structure, MEP, doors, taxes and
                  wastage.
                </small>
              </span>
              <b>
                {totalCost === null
                  ? "Add your rates"
                  : `${project.rates.currency} ${fmt(totalCost)}`}
              </b>
            </div>
            <RatesForm
              rates={project.rates}
              onSave={(rates) =>
                run(
                  { type: "SET_RATES", rates },
                  "Update user-supplied rate library",
                )
              }
            />
            <h3>Calculation assumptions</h3>
            {project.assumptions.map((a) => (
              <p className="assumption" key={a}>
                {a}
              </p>
            ))}
          </section>
        )}
        {tab === "intelligence" && (
          <section className="content-scroll">
            <div className="content-intro">
              <p>Geometry-derived findings, with their methods made visible.</p>
              <button
                className="button subtle"
                onClick={() => setSettings(true)}
              >
                <SlidersHorizontal size={15} />
                Participation settings
              </button>
            </div>
            <div className="finding-grid">
              {hab.map((h) => (
                <article className="finding" key={h.roomId}>
                  <span className="eyebrow">ESTIMATED · GEOMETRY</span>
                  <h3>{h.name}</h3>
                  <b className="finding-number">
                    {fmt(h.glazingRatio * 100)}
                    <small>%</small>
                  </b>
                  <p>External glazing / clear floor area</p>
                  <div className="finding-line">
                    <Leaf size={14} />
                    {h.crossVentilation
                      ? "Openings on multiple exterior faces"
                      : "Single-face ventilation potential"}
                  </div>
                  <div className="finding-line">
                    <MoveHorizontal size={14} />
                    {circ.hops[h.roomId] ?? "—"} door connection from gallery
                  </div>
                  <button
                    className="text-link"
                    onClick={() => {
                      setSelected(h.roomId);
                      setTab("studio");
                    }}
                  >
                    Inspect room <ArrowUpRight size={13} />
                  </button>
                </article>
              ))}
            </div>
            <div className="notice">
              These are habitability indicators, not verified daylight, airflow,
              accessibility or regulatory results. No licensed municipal code
              pack is loaded.
            </div>
          </section>
        )}
        {tab === "history" && (
          <section className="content-scroll">
            <div className="content-intro">
              <p>Rationale, provenance, and the effects of each operation.</p>
              <button
                className="button subtle"
                onClick={() =>
                  download(
                    "design-history.json",
                    JSON.stringify(bus.events, null, 2),
                  )
                }
              >
                <Download size={15} />
                Export history
              </button>
            </div>
            {bus.events.length ? (
              bus.events.map((e) => (
                <article className="history-event" key={e.id}>
                  <span className="history-revision">r{e.revision}</span>
                  <div>
                    <h3>{e.type.replaceAll("_", " ").toLowerCase()}</h3>
                    <p>{e.reason}</p>
                    <small>
                      {e.actor} · {new Date(e.timestamp).toLocaleTimeString()} ·{" "}
                      {e.affectedIds.length} affected elements
                    </small>
                    {e.invalidated.length > 0 && (
                      <div className="tags">
                        {e.invalidated.map((d) => (
                          <span key={d}>{d}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <History size={40} />
                <h3>The story starts with your first edit.</h3>
                <p>
                  Accept an alternative, move a wall or explore a suggestion.
                </p>
              </div>
            )}
          </section>
        )}
        <footer className="statusbar">
          <span>
            <span className="dot" />
            Concept workspace <span className="status-sep">/</span>Revision{" "}
            {project.revision}
          </span>
          <span>
            {project.building.rooms.length} spaces ·{" "}
            {project.building.walls.length} walls{" "}
            <span className="status-sep">/</span>SI units
          </span>
          <button onClick={() => setSearch(true)}>
            <CommandIcon size={11} /> K
          </button>
        </footer>
      </main>
      <aside className="right-panel">
        <div className="inspector-heading">
          <span className="section-label">INSPECTOR</span>
          <SlidersHorizontal size={14} />
        </div>
        {room ? (
          <div className="properties" key={room.id}>
            <div className="eyebrow">SPACE · CONCEPT</div>
            <h3>{room.name}</h3>
            <label>
              Space name
              <input
                aria-label="Space name"
                defaultValue={room.name}
                onBlur={(e) => {
                  if (e.target.value !== room.name)
                    run(
                      {
                        type: "RENAME_ROOM",
                        roomId: room.id,
                        name: e.target.value,
                      },
                      "Rename selected space",
                    );
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") e.currentTarget.blur();
                }}
              />
            </label>
            <div className="property-row">
              <span>Clear area</span>
              <b>{fmt(clearArea(room, project.program.wallThickness))} m²</b>
            </div>
            <div className="property-row">
              <span>Clear dimensions</span>
              <b>
                {fmt(room.rect.width - project.program.wallThickness)} ×{" "}
                {fmt(room.rect.depth - project.program.wallThickness)} m
              </b>
            </div>
            <div className="property-row">
              <span>Ceiling height</span>
              <b>{project.program.wallHeight} m</b>
            </div>
            <span className="property-hint">
              Select or drag a wall to adjust its boundary.
            </span>
          </div>
        ) : wall ? (
          <div className="properties">
            <div className="eyebrow">WALL · STRUCTURE UNASSESSED</div>
            <h3>Masonry partition</h3>
            <div className="property-row">
              <span>Length</span>
              <b>{fmt(length(wall))} m</b>
            </div>
            <div className="property-row">
              <span>Thickness</span>
              <b>{wall.thickness * 1000} mm</b>
            </div>
            <label>
              Move boundary (m)
              <input
                key={wall.id + project.revision}
                aria-label="Move wall distance"
                type="number"
                step=".05"
                defaultValue="0"
                onKeyDown={(e) => {
                  if (e.key === "Enter")
                    run(
                      {
                        type: "MOVE_WALL",
                        wallId: wall.id,
                        delta: Number(e.currentTarget.value),
                      },
                      "Move wall by explicit dimension",
                    );
                }}
              />
            </label>
            <p className="property-hint">
              Enter a signed distance and press Enter. Invalid geometry is
              rejected.
            </p>
          </div>
        ) : opening ? (
          <div className="properties">
            <div className="eyebrow">
              {opening.kind.toUpperCase()} · CONCEPT
            </div>
            <h3>
              {opening.kind === "window" ? "Exterior window" : "Room access"}
            </h3>
            <div className="property-row">
              <span>Size</span>
              <b>
                {opening.width.toFixed(2)} × {opening.height} m
              </b>
            </div>
            {opening.kind === "window" && (
              <label>
                Window width (m)
                <input
                  key={opening.id + project.revision}
                  aria-label="Window width"
                  type="number"
                  step=".1"
                  defaultValue={opening.width}
                  onBlur={(e) => {
                    if (Number(e.target.value) !== opening.width)
                      run(
                        {
                          type: "RESIZE_WINDOW",
                          openingId: opening.id,
                          width: Number(e.target.value),
                        },
                        "Set window width",
                      );
                  }}
                />
              </label>
            )}
          </div>
        ) : (
          <p className="muted">Select a space, wall or opening.</p>
        )}
        <div className="co-designer">
          <div className="co-heading">
            <span className="sparkle-tile">
              <Sparkles size={17} />
            </span>
            <div>
              <h3>Co-designer</h3>
              <small>Rules-based design intelligence</small>
            </div>
            <button
              className="icon-button"
              aria-label="Co-designer settings"
              onClick={() => setSettings(true)}
            >
              <Settings2 size={14} />
            </button>
          </div>
          <div className="co-status">
            <span className="dot" />
            You set the direction. Always.
          </div>
          {cards.length ? (
            cards.slice(0, 2).map((s) => (
              <article className="suggestion" key={s.id}>
                <span className="suggestion-type">
                  {s.discipline === "interiors"
                    ? "SPACE & LIVING"
                    : "LIGHT & OPENNESS"}
                </span>
                <h4>{s.title}</h4>
                <p>{s.reason}</p>
                <details>
                  <summary>Why this suggestion?</summary>
                  <p>{s.tradeoff}</p>
                  <p>
                    Method: deterministic geometry · confidence{" "}
                    {Math.round(s.confidence * 100)}% · source revision{" "}
                    {s.command.revision} · reversible
                  </p>
                </details>
                <div className="suggestion-actions">
                  <button
                    className="button primary"
                    onClick={() => {
                      setPreviewId(s.id);
                      setTab("studio");
                    }}
                  >
                    <Eye size={13} />
                    Preview
                  </button>
                  <button
                    className="text-link"
                    onClick={() => execute(s.command)}
                  >
                    Accept
                  </button>
                  <button
                    className="icon-button"
                    aria-label={`Reject ${s.title}`}
                    onClick={() => {
                      bus.reject(s.reason);
                      setRejected([...rejected, s.id]);
                      setPreviewId(null);
                      refresh();
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="quiet-state">
              <Leaf size={24} />
              <p>
                {project.autonomy.architecture === 0 &&
                project.autonomy.interiors === 0
                  ? "Participation is off. Your canvas is yours."
                  : "No new suggestions right now."}
              </p>
            </div>
          )}
          <p className="co-footnote">
            Proposals are checked against your model. Engineering approval stays
            with your professionals.
          </p>
        </div>
        <button className="import-button" onClick={() => file.current?.click()}>
          <Upload size={14} />
          Import semantic project
        </button>
        <input
          type="file"
          accept=".json"
          ref={file}
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) importProject(f);
            e.target.value = "";
          }}
        />
      </aside>
      {(toast || saveError) && (
        <div className={`toast ${saveError ? "error" : ""}`} role="status">
          {saveError || toast}
          <button aria-label="Dismiss message" onClick={() => setToast("")}>
            <X size={15} />
          </button>
        </div>
      )}
      {setup && (
        <ProjectDialog
          project={project}
          onClose={() => setSetup(false)}
          onCreate={(p) => {
            replaceProject(p);
            setSetup(false);
            generate(p);
          }}
        />
      )}
      {settings && (
        <Modal
          title="You set the level of participation."
          eyebrow="CO-DESIGNER CONTROLS"
          onClose={() => setSettings(false)}
        >
          <p className="muted">
            Each discipline has its own autonomy. High autonomy never grants
            engineering approval.
          </p>
          <div className="autonomy-list">
            {disciplines.map((d) => (
              <div className="autonomy-row" key={d}>
                <label htmlFor={`autonomy-${d}`}>
                  {d}
                  <small>
                    {[
                      "structure",
                      "plumbing",
                      "electrical",
                      "hvac",
                      "fire",
                      "compliance",
                    ].includes(d)
                      ? "Analysis provider not connected"
                      : d === "cost"
                        ? "Rates and quantities only"
                        : "Geometry rules available"}
                  </small>
                </label>
                <select
                  id={`autonomy-${d}`}
                  value={project.autonomy[d]}
                  onChange={(e) =>
                    run(
                      {
                        type: "SET_AUTONOMY",
                        discipline: d,
                        level: Number(e.target.value),
                        delegate: false,
                      },
                      `Set ${d} participation to ${autonomyLabels[Number(e.target.value)]}`,
                    )
                  }
                >
                  {autonomyLabels.map((label, i) => (
                    <option value={i} key={label}>
                      {i} · {label}
                    </option>
                  ))}
                </select>
                {project.autonomy[d] === 5 && (
                  <label className="check-label">
                    <input
                      type="checkbox"
                      checked={project.delegated.includes(d)}
                      onChange={(e) =>
                        run(
                          {
                            type: "SET_AUTONOMY",
                            discipline: d,
                            level: 5,
                            delegate: e.target.checked,
                          },
                          `${e.target.checked ? "Grant" : "Revoke"} delegation for ${d}`,
                        )
                      }
                    />
                    Delegate reversible furniture placement{" "}
                    {d !== "interiors" && "(no automatic actions available)"}
                  </label>
                )}
              </div>
            ))}
          </div>
          <div className="notice">
            Off: no proposals. Observe: serious validation issues only. Suggest:
            contextual cards. Preview: ghost geometry. Auto-safe: reversible
            furniture placement. Delegated: the same bounded action requires
            explicit scope consent. Architecture changes always need acceptance.
          </div>
        </Modal>
      )}
      {account && (
        <Modal
          title={
            session ? "Your account workspace." : "Keep your projects together."
          }
          eyebrow="ACCOUNT"
          onClose={() => setAccount(false)}
        >
          <div className="eyebrow">ON THIS DEVICE</div>
          <div className="cloud-list">
            {localProjects().map((p) => (
              <button key={p.id} onClick={() => openLocal(p.id)}>
                <Layers3 size={15} />
                {p.name}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
          {session ? (
            <>
              <p>Signed in as {session.email}</p>
              <button className="button primary" onClick={sync}>
                Save current project to account
              </button>
              <div className="cloud-list">
                {cloudProjects.map((p) => (
                  <button key={p.id} onClick={() => openCloud(p.id)}>
                    <Layers3 size={15} />
                    {p.name}
                    <ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
              <button
                className="text-link"
                onClick={async () => {
                  await fetch("/api/v1/session", { method: "DELETE" });
                  setSession(null);
                  setServerRevision(null);
                  setCloudProjects([]);
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <AccountForm
              onSuccess={(data) => {
                setSession(data);
                setAccount(false);
                notify("Signed in. Account project storage is available.");
              }}
            />
          )}
        </Modal>
      )}
      {search && (
        <Modal
          title="What would you like to do?"
          eyebrow="COMMAND SEARCH"
          onClose={() => setSearch(false)}
        >
          <CommandSearch
            actions={[
              ["Explore alternatives", () => generate(project)],
              ["New / edit project", () => setSetup(true)],
              [
                "Show 2D plan",
                () => {
                  setView("2d");
                  setTab("studio");
                },
              ],
              [
                "Show 3D model",
                () => {
                  setView("3d");
                  setTab("studio");
                },
              ],
              ["Undo", () => history("undo")],
              ["Redo", () => history("redo")],
              ["Quantities and rates", () => setTab("quantities")],
              ["Design history", () => setTab("history")],
              ["Autonomy settings", () => setSettings(true)],
              [
                "Export project",
                () =>
                  download(
                    `${project.name}.json`,
                    JSON.stringify(project, null, 2),
                  ),
              ],
            ]}
            onClose={() => setSearch(false)}
          />
        </Modal>
      )}
    </div>
  );
}
