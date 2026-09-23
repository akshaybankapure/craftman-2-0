import { useRef, useState } from "react";
import {
  siteBounds,
  clearArea,
  type Project,
  type Wall,
  type Command,
} from "@craftman/core";
export const roomColors: Record<string, string> = {
  living: "#e9e5d7",
  bedroom: "#e3e8dc",
  kitchen: "#ebdfd1",
  bathroom: "#dce5e5",
  corridor: "#f4f2eb",
};
export function Plan({
  project,
  selected,
  onSelect,
  onCommand,
  preview,
  mini = false,
}: {
  project: Project;
  selected?: string;
  onSelect?: (id: string) => void;
  onCommand?: (command: Command) => void;
  preview?: Project;
  mini?: boolean;
}) {
  const svg = useRef<SVGSVGElement>(null),
    [drag, setDrag] = useState<{
      wall: Wall;
      start: number;
      delta: number;
    } | null>(null);
  const site = siteBounds(project.site),
    pad = mini ? 1 : 2.4;
  const position = (e: React.PointerEvent) => {
    const point = svg.current!.createSVGPoint();
    point.x = e.clientX;
    point.y = e.clientY;
    return point.matrixTransform(svg.current!.getScreenCTM()!.inverse());
  };
  const { rooms, walls, openings, furniture } = project.building;
  const openingLine = (
    o: Project["building"]["openings"][number],
    p = project,
  ) => {
    const w = p.building.walls.find((w) => w.id === o.wallId)!;
    const l = Math.hypot(w.b.x - w.a.x, w.b.y - w.a.y),
      dx = (w.b.x - w.a.x) / l,
      dy = (w.b.y - w.a.y) / l;
    return {
      x1: w.a.x + dx * o.offset,
      y1: w.a.y + dy * o.offset,
      x2: w.a.x + dx * (o.offset + o.width),
      y2: w.a.y + dy * (o.offset + o.width),
    };
  };
  return (
    <svg
      ref={svg}
      className={`plan ${mini ? "mini" : ""}`}
      aria-label={mini ? "Alternative floor plan" : "Editable floor plan"}
      viewBox={`${site.x - pad} ${site.y - pad} ${site.width + 2 * pad} ${site.depth + 2 * pad}`}
      onPointerMove={(e) => {
        if (!drag) return;
        const pos = position(e),
          n = drag.wall.a.x === drag.wall.b.x ? pos.x : pos.y;
        setDrag({ ...drag, delta: Math.round((n - drag.start) / 0.05) * 0.05 });
      }}
      onPointerUp={() => {
        if (drag && Math.abs(drag.delta) > 0.001)
          onCommand?.({
            revision: project.revision,
            actor: "user",
            reason: "Drag wall with 50 mm snap",
            action: {
              type: "MOVE_WALL",
              wallId: drag.wall.id,
              delta: drag.delta,
            },
          });
        setDrag(null);
      }}
      onPointerCancel={() => setDrag(null)}
    >
      <defs>
        <pattern
          id={mini ? "grid-mini" : "grid"}
          width=".5"
          height=".5"
          patternUnits="userSpaceOnUse"
        >
          <circle cx=".02" cy=".02" r=".013" fill="#b9c0b5" />
        </pattern>
      </defs>
      {!mini && (
        <rect
          x={site.x - pad}
          y={site.y - pad}
          width={site.width + pad * 2}
          height={site.depth + pad * 2}
          fill="url(#grid)"
        />
      )}
      <rect
        x={site.x}
        y={site.y}
        width={site.width}
        height={site.depth}
        fill="#e8ecdf"
        fillOpacity=".55"
        stroke="#9ba98e"
        strokeWidth=".035"
      />
      <rect
        x={site.x + project.program.setback}
        y={site.y + project.program.setback}
        width={Math.max(0, site.width - 2 * project.program.setback)}
        height={Math.max(0, site.depth - 2 * project.program.setback)}
        fill="none"
        stroke="#aab69e"
        strokeDasharray=".15 .13"
        strokeWidth=".025"
      />
      {!mini && (
        <>
          <path
            d={`M ${site.x} ${site.y - 0.8} h ${site.width} M ${site.x} ${site.y - 1} v .4 M ${site.x + site.width} ${site.y - 1} v .4`}
            stroke="#7f8b77"
            strokeWidth=".025"
          />
          <text
            x={site.x + site.width / 2}
            y={site.y - 1.05}
            textAnchor="middle"
            className="dimension"
          >
            {site.width.toFixed(2)} m
          </text>
          <text
            transform={`translate(${site.x + site.width + 1} ${site.y + site.depth / 2}) rotate(90)`}
            textAnchor="middle"
            className="dimension"
          >
            {site.depth.toFixed(2)} m
          </text>
          <text
            x={site.x + 0.15}
            y={site.y + site.depth + 0.65}
            className="site-caption"
          >
            SITE BOUNDARY · {project.program.setback.toFixed(1)} m SETBACK
            ASSUMPTION
          </text>
        </>
      )}
      {rooms.map((r) => (
        <g
          key={r.id}
          onClick={() => onSelect?.(r.id)}
          className="room-shape"
          role={mini ? undefined : "button"}
          tabIndex={mini ? undefined : 0}
          aria-label={`Select ${r.name}`}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSelect?.(r.id);
          }}
        >
          <rect
            x={r.rect.x}
            y={r.rect.y}
            width={r.rect.width}
            height={r.rect.depth}
            fill={roomColors[r.kind]}
            stroke={selected === r.id ? "#53704b" : "none"}
            strokeWidth=".08"
          />
          {!mini && (
            <>
              <text
                x={r.rect.x + r.rect.width / 2}
                y={r.rect.y + r.rect.depth / 2 - 0.1}
                textAnchor="middle"
                className="room-name"
                transform={
                  r.kind === "corridor"
                    ? `rotate(90 ${r.rect.x + r.rect.width / 2} ${r.rect.y + r.rect.depth / 2})`
                    : undefined
                }
              >
                {r.name}
              </text>
              {r.kind !== "corridor" && (
                <text
                  x={r.rect.x + r.rect.width / 2}
                  y={r.rect.y + r.rect.depth / 2 + 0.3}
                  textAnchor="middle"
                  className="room-area"
                >
                  {clearArea(r, project.program.wallThickness).toFixed(1)} m²
                </text>
              )}
            </>
          )}
        </g>
      ))}
      {furniture.map((f) => (
        <g key={f.id} className="furniture">
          <rect
            x={f.rect.x - f.clearance}
            y={f.rect.y - f.clearance}
            width={f.rect.width + 2 * f.clearance}
            height={f.rect.depth + 2 * f.clearance}
            rx=".05"
            fill="none"
            stroke="#9ba78f"
            strokeWidth=".016"
            strokeDasharray=".07 .07"
          />
          <rect
            x={f.rect.x}
            y={f.rect.y}
            width={f.rect.width}
            height={f.rect.depth}
            rx=".07"
            fill="#f7f5ed"
            stroke="#9ca08e"
            strokeWidth=".035"
          />
          {f.kind === "bed" && (
            <>
              <rect
                x={f.rect.x + 0.1}
                y={f.rect.y + f.rect.depth - 0.48}
                width={f.rect.width / 2 - 0.15}
                height=".35"
                rx=".06"
                fill="#deded0"
              />
              <rect
                x={f.rect.x + f.rect.width / 2 + 0.05}
                y={f.rect.y + f.rect.depth - 0.48}
                width={f.rect.width / 2 - 0.15}
                height=".35"
                rx=".06"
                fill="#deded0"
              />
            </>
          )}
        </g>
      ))}
      {walls.map((w) => (
        <g key={w.id}>
          <line
            x1={w.a.x}
            y1={w.a.y}
            x2={w.b.x}
            y2={w.b.y}
            stroke={selected === w.id ? "#678a5b" : "#5c6054"}
            strokeWidth={w.thickness}
            strokeLinecap="square"
          />
          {!mini && (
            <line
              x1={w.a.x}
              y1={w.a.y}
              x2={w.b.x}
              y2={w.b.y}
              stroke="transparent"
              strokeWidth=".35"
              className="wall-hit"
              onClick={() => onSelect?.(w.id)}
              onPointerDown={(e) => {
                e.stopPropagation();
                e.currentTarget.setPointerCapture(e.pointerId);
                const pos = position(e);
                setDrag({
                  wall: w,
                  start: w.a.x === w.b.x ? pos.x : pos.y,
                  delta: 0,
                });
                onSelect?.(w.id);
              }}
            />
          )}
        </g>
      ))}
      {openings.map((o) => (
        <g key={o.id} onClick={() => onSelect?.(o.id)} className="opening">
          <line
            {...openingLine(o)}
            stroke={o.kind === "window" ? "#a4c5c7" : "#faf9f3"}
            strokeWidth={project.program.wallThickness + 0.035}
          />
          {o.kind === "window" && (
            <line {...openingLine(o)} stroke="#607d7e" strokeWidth=".032" />
          )}
          {!mini &&
            o.kind === "door" &&
            (() => {
              const l = openingLine(o),
                w = walls.find((w) => w.id === o.wallId)!;
              return (
                <path
                  d={
                    w.a.x === w.b.x
                      ? `M ${l.x1} ${l.y1} h ${o.width} A ${o.width} ${o.width} 0 0 1 ${l.x2} ${l.y2}`
                      : `M ${l.x1} ${l.y1} v ${o.width} A ${o.width} ${o.width} 0 0 0 ${l.x2} ${l.y2}`
                  }
                  fill="none"
                  stroke="#9b9e90"
                  strokeWidth=".023"
                />
              );
            })()}
        </g>
      ))}
      {preview?.building.openings
        .filter(
          (o) =>
            o.kind === "window" &&
            openings.find((x) => x.id === o.id)?.width !== o.width,
        )
        .map((o) => (
          <line
            key={o.id}
            {...openingLine(o, preview)}
            stroke="#6d945e"
            strokeWidth=".35"
            opacity=".7"
          />
        ))}
      {preview?.building.furniture
        .filter((f) => !furniture.some((x) => x.id === f.id))
        .map((f) => (
          <rect
            key={f.id}
            {...{
              x: f.rect.x,
              y: f.rect.y,
              width: f.rect.width,
              height: f.rect.depth,
            }}
            fill="#82a37366"
            stroke="#678a5b"
            strokeWidth=".05"
            strokeDasharray=".1 .07"
          />
        ))}
      {drag && (
        <>
          <line
            x1={
              drag.wall.a.x + (drag.wall.a.x === drag.wall.b.x ? drag.delta : 0)
            }
            y1={
              drag.wall.a.y + (drag.wall.a.x !== drag.wall.b.x ? drag.delta : 0)
            }
            x2={
              drag.wall.b.x + (drag.wall.a.x === drag.wall.b.x ? drag.delta : 0)
            }
            y2={
              drag.wall.b.y + (drag.wall.a.x !== drag.wall.b.x ? drag.delta : 0)
            }
            stroke="#6b945e"
            strokeWidth=".15"
            strokeDasharray=".12 .1"
          />
          <text
            x={drag.wall.a.x + 0.4}
            y={drag.wall.a.y - 0.4}
            className="dimension"
          >
            {drag.delta.toFixed(2)} m
          </text>
        </>
      )}
    </svg>
  );
}
