import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const lime = "#d0ff00";
export function box(
  g: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
  r = 0,
  opacity = 1,
) {
  const geometry = r
    ? new RoundedBoxGeometry(w, h, d, 2, r)
    : new T.BoxGeometry(w, h, d);
  const material = new T.MeshStandardMaterial({
    color,
    roughness: 0.73,
    metalness: 0.23,
    transparent: opacity < 1,
    opacity,
    depthWrite: opacity === 1,
  });
  if (color === lime) material.emissive.set(lime);
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = opacity === 1;
  mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function surface(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  paint: (c: CanvasRenderingContext2D) => void,
  flat = false,
) {
  const canvas = document.createElement("canvas");
  const resolution = flat ? 128 : 512;
  canvas.width = resolution;
  canvas.height = Math.round((resolution * h) / w);
  const c = canvas.getContext("2d")!;
  c.scale(resolution, resolution);
  paint(c);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const mesh = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  mesh.position.set(x, y, z);
  if (flat) mesh.rotation.x = -Math.PI / 2;
  parent.add(mesh);
  return mesh;
}
export function glow(
  g: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  color = "#000000",
) {
  return surface(
    g,
    x,
    y,
    z,
    w,
    d,
    (c) => {
      c.scale(1, d / w);
      const gradient = c.createRadialGradient(0.5, 0.5, 0, 0.5, 0.5, 0.5);
      gradient.addColorStop(0, color + "eb");
      gradient.addColorStop(0.5, color + "75");
      gradient.addColorStop(1, color + "00");
      c.fillStyle = gradient;
      c.fillRect(0, 0, 1, 1);
    },
    true,
  );
}
export function dispose(g: T.Group) {
  const materials = new Set<T.MeshStandardMaterial>();
  g.traverse((o) => {
    if (o instanceof T.Mesh) {
      if (o instanceof T.InstancedMesh) o.dispose();
      o.geometry.dispose();
      if (!o.userData.cached) materials.add(o.material);
    }
  });
  materials.forEach((m) => {
    m.map?.dispose();
    m.dispose();
  });
}
// Collapse identical static furniture parts into a single GPU draw per shape and finish.
export function batch(root: T.Group) {
  root.updateMatrixWorld(true);
  const sets = new Map<string, T.Mesh[]>();
  root.traverse((m) => {
    if (
      !(m instanceof T.Mesh) ||
      m.material.transparent ||
      m.material.map ||
      m.userData.dynamic
    )
      return;
    const key = JSON.stringify([
      m.geometry.type,
      m.geometry.parameters,
      m.material.color.getHex(),
      m.material.emissive?.getHex(),
      m.material.roughness,
    ]);
    const list = sets.get(key) ?? [];
    list.push(m);
    sets.set(key, list);
  });
  sets.forEach((list) => {
    if (list.length < 2) return;
    const first = list[0];
    const instances = new T.InstancedMesh(
      first.geometry,
      first.material,
      list.length,
    );
    instances.castShadow = first.castShadow;
    instances.receiveShadow = true;
    list.forEach((m, i) => {
      instances.setMatrixAt(i, m.matrixWorld);
      m.removeFromParent();
      if (i) {
        m.geometry.dispose();
        (m.material as T.Material).dispose();
      }
    });
    root.add(instances);
  });
}
export type Frame = {
  time: number;
  intro: number;
  hover: number;
  scroll: number;
  pointer: number;
  low: boolean;
};
export const ease = (x: number) => {
  const t = T.MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};
