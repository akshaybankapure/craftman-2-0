import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { siteBounds, length, type Project } from "@craftman/core";
export function Model3D({ project }: { project: Project }) {
  const mount = useRef<HTMLDivElement>(null),
    [error, setError] = useState("");
  const geometryKey = JSON.stringify([
    project.site,
    project.building.rooms.map((r) => [r.id, r.kind, r.rect]),
    project.building.walls.map((w) => [w.a, w.b, w.height, w.thickness]),
    project.building.openings.map((o) => [
      o.wallId,
      o.kind,
      o.offset,
      o.width,
      o.height,
      o.sill,
    ]),
    project.building.furniture.map((f) => [f.rect, f.height, f.kind]),
  ]);
  useEffect(() => {
    const el = mount.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setError(
        "3D requires WebGL2. The semantic model and 2D editor remain available.",
      );
      return;
    }
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#ecede5");
    const site = siteBounds(project.site),
      scale = Math.max(site.width, site.depth);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 1000);
    camera.position.set(
      site.x + site.width * 1.6,
      scale * 1.15,
      site.y + site.depth * 1.45,
    );
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(site.x + site.width / 2, 0, site.y + site.depth / 2);
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 3;
    controls.maxDistance = 150;
    controls.enableDamping = false;
    controls.update();
    scene.add(new THREE.HemisphereLight("#ffffff", "#979783", 2.5));
    const sun = new THREE.DirectionalLight("#fff8e7", 3);
    sun.position.set(10, 25, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -30;
    sun.shadow.camera.right = 30;
    sun.shadow.camera.top = 30;
    sun.shadow.camera.bottom = -30;
    scene.add(sun);
    const materials = new Map<string, THREE.MeshStandardMaterial>();
    const box = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      color: string,
      opacity = 1,
    ) => {
      if (w <= 0 || h <= 0 || d <= 0) return;
      const key = color + opacity;
      let mat = materials.get(key);
      if (!mat) {
        mat = new THREE.MeshStandardMaterial({
          color,
          roughness: 0.9,
          transparent: opacity < 1,
          opacity,
        });
        materials.set(key, mat);
      }
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = opacity === 1;
      mesh.receiveShadow = true;
      scene.add(mesh);
    };
    box(
      site.x + site.width / 2,
      -0.18,
      site.y + site.depth / 2,
      site.width + 0.6,
      0.2,
      site.depth + 0.6,
      "#cbd3bd",
    );
    for (const r of project.building.rooms)
      box(
        r.rect.x + r.rect.width / 2,
        -0.025,
        r.rect.y + r.rect.depth / 2,
        r.rect.width,
        0.15,
        r.rect.depth,
        r.kind === "bathroom" ? "#d0dedb" : "#e5dbc7",
      );
    // Host wall solids are segmented around opening intervals, including sill and lintel.
    for (const w of project.building.walls) {
      const len = length(w),
        vertical = w.a.x === w.b.x,
        ops = project.building.openings
          .filter((o) => o.wallId === w.id)
          .sort((a, b) => a.offset - b.offset);
      const segment = (
        from: number,
        to: number,
        bottom: number,
        top: number,
      ) => {
        const mid = (from + to) / 2;
        box(
          w.a.x + (vertical ? 0 : mid),
          (bottom + top) / 2,
          w.a.y + (vertical ? mid : 0),
          vertical ? w.thickness : to - from,
          top - bottom,
          vertical ? to - from : w.thickness,
          "#eeeadd",
        );
      };
      let cursor = 0;
      for (const o of ops) {
        segment(cursor, o.offset, 0, w.height);
        segment(o.offset, o.offset + o.width, 0, o.sill);
        segment(o.offset, o.offset + o.width, o.sill + o.height, w.height);
        if (o.kind === "window") {
          const mid = o.offset + o.width / 2;
          box(
            w.a.x + (vertical ? 0 : mid),
            o.sill + o.height / 2,
            w.a.y + (vertical ? mid : 0),
            vertical ? 0.04 : o.width,
            o.height,
            vertical ? o.width : 0.04,
            "#9fbfc1",
            0.5,
          );
        }
        cursor = o.offset + o.width;
      }
      segment(cursor, len, 0, w.height);
    }
    for (const f of project.building.furniture)
      box(
        f.rect.x + f.rect.width / 2,
        f.height / 2,
        f.rect.y + f.rect.depth / 2,
        f.rect.width,
        f.height,
        f.rect.depth,
        f.kind === "bed" ? "#b7c3a5" : "#c9bba0",
      );
    const render = () => renderer.render(scene, camera),
      resize = () => {
        const width = el.clientWidth,
          height = el.clientHeight;
        renderer.setSize(width, height);
        if (!width || !height) return;
        camera.aspect = width / height;
        const fov = Math.min(
          THREE.MathUtils.degToRad(camera.fov),
          2 *
            Math.atan(
              Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) *
                camera.aspect,
            ),
        );
        const radius = Math.hypot(
          site.width / 2 + 0.3,
          site.depth / 2 + 0.3,
          project.program.wallHeight,
        );
        const direction = camera.position
          .clone()
          .sub(controls.target)
          .normalize();
        camera.position
          .copy(controls.target)
          .addScaledVector(direction, (radius / Math.sin(fov / 2)) * 1.06);
        camera.updateProjectionMatrix();
        controls.update();
        render();
      };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    controls.addEventListener("change", render);
    resize();
    return () => {
      observer.disconnect();
      controls.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [geometryKey]);
  return (
    <div
      className="model3d"
      ref={mount}
      aria-label="Synchronized 3D building model"
    >
      {error && <p className="render-error">{error}</p>}
      <span className="model-caption">SEMANTIC MODEL · ORBIT TO EXPLORE</span>
    </div>
  );
}
