import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Box,
  Check,
  ChevronDown,
  Compass,
  Layers3,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  emptyProject,
  siteBounds,
  toMetres,
  fromMetres,
  parseBrief,
  ProgramSchema,
  ProjectSchema,
  type Project,
  type Rates,
  type OptimizationResult,
  type Candidate,
} from "@craftman/core";
const fmt = (n: number) =>
  n.toLocaleString(undefined, { maximumFractionDigits: 1 });

export function signed(n: number) {
  return `${n >= 0 ? "+" : ""}${n.toFixed(1)}`;
}
export function Metric({
  label,
  value,
  unit,
  note,
}: {
  label: string;
  value: string;
  unit: string;
  note?: string;
}) {
  return (
    <div className="metric">
      <span>{label}</span>
      <b>
        {value}
        <small>{unit}</small>
      </b>
      {note && <em>{note}</em>}
    </div>
  );
}
export function Modal({
  title,
  eyebrow,
  children,
  onClose,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const list = box.current?.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, [tabindex="0"]',
        );
        if (!list?.length) return;
        const first = list[0],
          last = list[list.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === box.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, []);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={box}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close icon-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={19} />
        </button>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}
export function ProjectDialog({
  project,
  onClose,
  onCreate,
}: {
  project: Project;
  onClose: () => void;
  onCreate: (p: Project) => void;
}) {
  const bounds = siteBounds(project.site),
    [unit, setUnit] = useState<"m" | "ft">("ft"),
    [width, setWidth] = useState(fromMetres(bounds.width, "ft").toFixed(2)),
    [depth, setDepth] = useState(fromMetres(bounds.depth, "ft").toFixed(2)),
    [name, setName] = useState(project.name),
    [location, setLocation] = useState(project.location),
    [brief, setBrief] = useState(project.program.brief),
    [bedrooms, setBedrooms] = useState(project.program.bedrooms),
    [setback, setSetback] = useState(String(project.program.setback)),
    [error, setError] = useState(""),
    [site, setSite] = useState<Project["site"] | null>(null);
  return (
    <Modal
      title="Give your next idea some ground."
      eyebrow="PROJECT & DESIGN PROGRAM"
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          try {
            const p = emptyProject(name);
            p.location = location;
            p.program = ProgramSchema.parse({
              ...project.program,
              bedrooms,
              setback: Number(setback),
            });
            p.program = parseBrief(brief, p.program);
            const w = toMetres(Number(width), unit),
              d = toMetres(Number(depth), unit);
            p.site = site ?? [
              { x: 0, y: 0 },
              { x: w, y: 0 },
              { x: w, y: d },
              { x: 0, y: d },
            ];
            siteBounds(p.site);
            onCreate(ProjectSchema.parse(p));
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        <div className="form-grid">
          <label>
            Project name
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Location
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </label>
        </div>
        <div className="form-grid three">
          <label>
            Plot width
            <input
              required
              aria-label="Plot width"
              type="number"
              min="1"
              step=".01"
              value={width}
              onChange={(e) => {
                setWidth(e.target.value);
                setSite(null);
              }}
            />
          </label>
          <label>
            Plot depth
            <input
              required
              aria-label="Plot depth"
              type="number"
              min="1"
              step=".01"
              value={depth}
              onChange={(e) => {
                setDepth(e.target.value);
                setSite(null);
              }}
            />
          </label>
          <label>
            Units
            <select
              value={unit}
              onChange={(e) => {
                const u = e.target.value as "m" | "ft";
                setWidth(
                  fromMetres(toMetres(Number(width), unit), u).toFixed(3),
                );
                setDepth(
                  fromMetres(toMetres(Number(depth), unit), u).toFixed(3),
                );
                setUnit(u);
              }}
            >
              <option value="ft">Feet</option>
              <option value="m">Metres</option>
            </select>
          </label>
        </div>
        <label className="site-import">
          Import a site polygon (GeoJSON, metre coordinates)
          <input
            type="file"
            accept=".json,.geojson"
            onChange={async (e) => {
              try {
                const f = e.target.files?.[0];
                if (!f) return;
                if (f.size > 100000) throw new Error("Site file too large.");
                const raw = JSON.parse(await f.text()),
                  g = raw.type === "Feature" ? raw.geometry : raw;
                if (g.type !== "Polygon" || g.coordinates.length !== 1)
                  throw new Error(
                    "Provide one Polygon without holes, in local metres.",
                  );
                const points = g.coordinates[0].map((v: number[]) => ({
                  x: v[0],
                  y: v[1],
                }));
                if (
                  points.length === 5 &&
                  points[0].x === points[4].x &&
                  points[0].y === points[4].y
                )
                  points.pop();
                const b = siteBounds(points);
                setSite(points);
                setWidth(fromMetres(b.width, unit).toFixed(2));
                setDepth(fromMetres(b.depth, unit).toFixed(2));
                setError("");
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          />
        </label>
        <div className="form-grid">
          <label>
            Bedrooms
            <select
              aria-label="Bedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(Number(e.target.value))}
            >
              {[1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n} bedroom{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </label>
          <label>
            Assumed setback (m)
            <input
              aria-label="Setback"
              type="number"
              min="0"
              max="10"
              step=".1"
              value={setback}
              onChange={(e) => setSetback(e.target.value)}
            />
          </label>
        </div>
        <label>
          Your design brief
          <textarea
            aria-label="Your design brief"
            rows={3}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="2 bedrooms, generous daylight, simple footprint"
          />
        </label>
        <div className="notice">
          Single storey · one dwelling · rectangular site. Bedroom count can be
          read from the brief; other preferences remain design notes. Setback is
          your assumption, not a municipal rule.
        </div>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div className="modal-actions">
          <button type="button" className="button subtle" onClick={onClose}>
            Cancel
          </button>
          <button className="button primary" type="submit">
            <Sparkles size={15} />
            Create & explore
          </button>
        </div>
        <p className="fine-print">
          Creates a new local project. Previous projects remain available from
          the account menu under On this device.
        </p>
      </form>
    </Modal>
  );
}
export function RatesForm({
  rates,
  onSave,
}: {
  rates: Rates;
  onSave: (r: Rates) => void;
}) {
  const [draft, setDraft] = useState(rates);
  useEffect(() => setDraft(rates), [rates]);
  return (
    <form
      className="rates-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(draft);
      }}
    >
      <h3>Your rate library</h3>
      <div className="form-grid three">
        {(["masonry", "floor", "glazing"] as const).map((key) => (
          <label key={key}>
            {key} / {key === "masonry" ? "m³" : "m²"}
            <input
              type="number"
              min="0"
              step=".01"
              value={draft[key] ?? ""}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  [key]: e.target.value === "" ? null : Number(e.target.value),
                })
              }
            />
          </label>
        ))}
      </div>
      <div className="form-grid">
        <label>
          Rate source
          <input
            required
            placeholder="Supplier quote / schedule"
            value={draft.source}
            onChange={(e) => setDraft({ ...draft, source: e.target.value })}
          />
        </label>
        <label>
          Rate date
          <input
            required
            type="date"
            value={draft.date}
            onChange={(e) => setDraft({ ...draft, date: e.target.value })}
          />
        </label>
        <label>
          Currency
          <select
            value={draft.currency}
            onChange={(e) =>
              setDraft({
                ...draft,
                currency: e.target.value as Rates["currency"],
              })
            }
          >
            <option>INR</option>
            <option>USD</option>
            <option>EUR</option>
          </select>
        </label>
      </div>
      <button className="button primary">Apply rates</button>
    </form>
  );
}
export function AccountForm({
  onSuccess,
}: {
  onSuccess: (data: { email: string }) => void;
}) {
  const [mode, setMode] = useState<"register" | "login">("register"),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          const r = await fetch(`/api/v1/${mode}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          if (!r.headers.get("content-type")?.includes("application/json"))
            throw new Error(
              "Account service is offline. Start the API and PostgreSQL; local editing is available.",
            );
          const d = await r.json();
          if (!r.ok) throw new Error(d.error ?? "Authentication failed");
          onSuccess(d);
        } catch (e) {
          setError((e as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="view-switch">
        <button
          type="button"
          className={mode === "register" ? "active" : ""}
          onClick={() => setMode("register")}
        >
          Create account
        </button>
        <button
          type="button"
          className={mode === "login" ? "active" : ""}
          onClick={() => setMode("login")}
        >
          Sign in
        </button>
      </div>
      <label>
        Email
        <input
          autoComplete="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Password
        <input
          autoComplete={
            mode === "register" ? "new-password" : "current-password"
          }
          type="password"
          required
          minLength={12}
          maxLength={128}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <p className="fine-print">
        At least 12 characters. Passwords are hashed by the account service.
      </p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button disabled={busy} className="button primary">
        {busy
          ? "Connecting…"
          : mode === "register"
            ? "Create account"
            : "Sign in"}
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
export function CommandSearch({
  actions,
  onClose,
}: {
  actions: [string, () => void][];
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  return (
    <>
      <label className="search-input">
        <Search size={18} />
        <input
          aria-label="Search commands"
          placeholder="Search actions…"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="command-list">
        {actions
          .filter(([name]) => name.toLowerCase().includes(query.toLowerCase()))
          .map(([name, fn]) => (
            <button
              key={name}
              onClick={() => {
                onClose();
                fn();
              }}
            >
              {name}
              <ArrowUpRight size={15} />
            </button>
          ))}
      </div>
    </>
  );
}
export function Pareto({
  result,
  onSelect,
}: {
  result: OptimizationResult;
  onSelect: (c: Candidate) => void;
}) {
  const points = result.archive,
    minX = Math.min(...points.map((c) => c.objectives.masonry)),
    maxX = Math.max(...points.map((c) => c.objectives.masonry)),
    minY = Math.min(...points.map((c) => c.objectives.usableArea)),
    maxY = Math.max(...points.map((c) => c.objectives.usableArea));
  return (
    <div className="pareto">
      <div>
        <span className="eyebrow">EXPLORE THE FRONTIER</span>
        <h3>Every choice has a tradeoff.</h3>
        <p>
          Click a point to select its plan.
          <br />
          Darker points have a higher glazing ratio.
        </p>
        <p className="fine-print">
          {points.length} non-dominated alternatives retained
        </p>
      </div>
      <svg viewBox="0 0 480 235" aria-label="Pareto tradeoff plot">
        <path d="M 50 12 V 190 H 465" fill="none" stroke="#b5bcab" />
        <text x="245" y="226" textAnchor="middle">
          Masonry volume (m³) →
        </text>
        <text transform="translate(14 110) rotate(-90)" textAnchor="middle">
          Usable room area (m²) →
        </text>
        {points.map((c) => (
          <circle
            key={c.id}
            cx={60 + ((c.objectives.masonry - minX) / (maxX - minX || 1)) * 390}
            cy={
              180 -
              ((c.objectives.usableArea - minY) / (maxY - minY || 1)) * 155
            }
            r={result.candidates.includes(c) ? 6 : 3.5}
            fill="#537248"
            opacity={Math.max(0.3, Math.min(1, c.objectives.glazingRatio * 5))}
            tabIndex={0}
            role="button"
            aria-label={`Select ${c.objectives.usableArea.toFixed(1)} square metre alternative`}
            onClick={() => onSelect(c)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSelect(c);
            }}
          >
            <title>
              {fmt(c.objectives.usableArea)} m² · {fmt(c.objectives.masonry)} m³
              · {fmt(c.objectives.glazingRatio * 100)}% glazing
            </title>
          </circle>
        ))}
      </svg>
    </div>
  );
}
