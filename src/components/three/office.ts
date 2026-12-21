import * as T from "three";
import {
  box,
  group,
  glow,
  surface,
  lime,
  batch,
  ease,
  type Frame,
} from "./materials";

const ink = "#202226",
  steel = "#70767e",
  paper = "#ded9cf";
function workstation(parent: T.Group, x: number, z: number) {
  const desk = group(parent, x, 0, z);
  glow(desk, 0, 0.012, 0, 3.6, 3);
  box(desk, 0, 0.78, 0, 2.48, 0.095, 0.95, paper, 0.04);
  box(desk, 0, 0.99, -0.35, 2.46, 0.31, 0.045, "#94948b");
  box(desk, 0, 0.94, 0.05, 0.16, 0.22, 0.16, "#806a51", 0.065);
  for (const side of [-1, 1]) {
    box(desk, side * 1.12, 0.37, 0, 0.09, 0.74, 0.82, steel);
    const unit = group(desk, side * 0.59, 0, 0);
    box(unit, 0, 1.22, -0.17, 0.82, 0.47, 0.064, ink, 0.03);
    box(unit, 0, 1.22, -0.134, 0.76, 0.405, 0.01, "#404650");
    box(unit, 0, 0.92, -0.17, 0.055, 0.22, 0.08, steel);
    box(unit, 0, 0.84, -0.17, 0.3, 0.02, 0.22, steel);
    box(unit, 0, 0.845, 0.2, 0.55, 0.035, 0.2, ink);
    box(unit, 0.39, 0.85, 0.2, 0.09, 0.04, 0.15, ink, 0.03);
    const chair = group(unit, 0, 0, 0.81);
    chair.rotation.y = side * 0.16;
    box(chair, 0, 0.52, 0, 0.68, 0.14, 0.61, ink, 0.065);
    box(chair, 0, 0.9, 0.29, 0.66, 0.77, 0.115, "#34373b", 0.055).rotation.x =
      0.12;
    box(chair, 0, 0.28, 0, 0.085, 0.48, 0.085, steel);
    for (let i = 0; i < 3; i++)
      box(chair, 0, 0.08, 0, 0.7, 0.05, 0.06, steel).rotation.y =
        (i * Math.PI) / 3;
    for (const s of [-1, 1])
      box(chair, s * 0.33, 0.67, 0, 0.04, 0.28, 0.29, ink);
  }
}
function plant(parent: T.Group, x: number, z: number) {
  const pot = group(parent, x, 0, z);
  glow(pot, 0, 0.01, 0, 1.7, 1.7);
  box(pot, 0, 0.34, 0, 0.66, 0.68, 0.66, ink, 0.12);
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4,
      r = 0.17 + (i % 4) * 0.082;
    const leaf = new T.Mesh(
      new T.OctahedronGeometry(),
      new T.MeshStandardMaterial({
        color: ["#455a16", "#859828", "#304817"][i % 3],
      }),
    );
    leaf.position.set(r * Math.sin(a), 1.06 + (i % 5) * 0.1, r * Math.cos(a));
    leaf.scale.set(0.14, 0.72, 0.105);
    leaf.rotation.order = "YXZ";
    leaf.rotation.set(r * 2, a, 0);
    leaf.castShadow = true;
    pot.add(leaf);
  }
}
export function office(low: boolean) {
  const model = new T.Group();
  const floor = box(model, 0, -0.24, 0, 15, 0.46, 7.5, "#33363c", 0.09);
  floor.material.roughness = 0.92;
  box(model, 0, -0.51, 0, 14.7, 0.1, 7.2, "#141519");
  for (let i = -6; i < 8; i++)
    box(model, i, 0.001, 0, 0.009, 0.005, 7.45, "#282b30");
  for (let i = -3; i < 4; i++)
    box(model, 0, 0.001, i, 14.98, 0.005, 0.009, "#282b30");
  box(model, 1, 1.5, -3.65, 13, 0.3 * 10, 0.2, "#33373e");
  box(model, 7.4, 1.5, 0, 0.2, 3, 7.5, "#24272c");
  box(model, -0.65, 1.48, -3.48, 5.9, 3, 0.22, "#23252a");
  surface(model, -0.65, 2.04, -3.36, 4.4, 1.1, (c) => {
    c.font = "bold 0.185px Arial";
    c.fillStyle = "white";
    c.fillText("WorkNest", 0.17, 0.19);
    c.fillStyle = lime;
    c.transform(1, 0, -0.45, 1, 0, 0);
    c.fillRect(0.11, 0.04, 0.035, 0.16);
    c.fillRect(0.17, 0.04, 0.035, 0.16);
  });
  for (const x of [-4.65, 3.1, 6.6]) {
    box(model, x, 2.79, -3.36, 0.28, 0.15, 0.3, ink);
    if (low && x !== 3.1) continue;
    const light = new T.PointLight("#ffe3b3", 6, 4);
    light.position.set(x, 2.45, -2.99);
    model.add(light);
  }
  box(
    model,
    -0.65,
    0.28,
    -3.32,
    5.7,
    0.035,
    0.1,
    "#ffdeb5",
  ).material.emissive.set("#ffdb93");
  const room = group(model, 5.55, 0, -1.62);
  for (const x of [-1.8, 1.8]) {
    for (const z of [-1.93, 0, 1.93])
      box(room, x, 1.47, z, 0.07, 2.94, 0.07, ink);
    box(room, x, 2.94, 0, 0.09, 0.1, 3.92, ink);
    box(room, x, 1.45, 0, 0.025, 2.9, 3.8, "#a4b2b1", 0, 0.14);
  }
  box(room, 0, 2.94, 1.93, 3.65, 0.1, 0.09, ink);
  box(room, 0.62, 1.46, 1.93, 2.32, 2.92, 0.03, "#b6bfc2", 0, 0.16);
  box(room, -0.54, 1.46, 1.93, 0.07, 2.92, 0.07, ink);
  box(room, 0, 0.78, 0, 1.28, 0.12, 2.62, paper, 0.06);
  box(room, 0, 0.39, 0, 0.48, 0.76, 1.9, steel);
  for (const s of [-1, 1])
    for (const z of [-0.8, 0, 0.8]) {
      box(room, s, 0.45, z, 0.56, 0.15, 0.6, ink, 0.07);
      box(room, s * 1.25, 0.72, z, 0.1, 0.63, 0.56, ink, 0.045);
      box(room, s, 0.21, z, 0.11, 0.42, 0.11, steel);
    }
  box(room, 0, 2.41, 0, 0.28, 0.1, 2.25, paper).material.emissive.set(
    "#ffe4b6",
  );
  const lamp = new T.PointLight("#ffdeb0", 5, 3.4);
  lamp.position.set(0, 2.22, 0);
  room.add(lamp);
  const sites = [
    [0.55, 1.84],
    [-2.65, 1.84],
    [3.75, 1.84],
    [-2.65, -2.14],
    [0.55, -2.14],
  ];
  for (const [x, z] of sites) workstation(model, x, z);
  // Private office with a glazed return, shelving and an open laptop.
  box(model, 5.38, 1.24, 2.5, 0.035, 2.48, 2.42, "#a3b2bc", 0, 0.23);
  for (const z of [1.28, 3.7])
    box(model, 5.38, 1.25, z, 0.075, 2.5, 0.075, ink);
  box(model, 5.38, 2.5, 2.49, 0.08, 0.08, 2.48, ink);
  box(model, 6.38, 0.73, 1.58, 1.64, 0.12, 0.79, "#ab8765");
  for (const x of [5.71, 7.05])
    box(model, x, 0.36, 1.58, 0.09, 0.72, 0.75, ink);
  box(model, 6.38, 0.825, 1.55, 0.74, 0.055, 0.47, steel);
  box(model, 6.38, 1.05, 1.28, 0.74, 0.48, 0.045, ink).rotation.x = -0.23;
  for (let i = 0; i < 4; i++)
    box(model, 7.07, 0.45 + i * 0.48, 2.81, 0.52, 0.075, 1.6, "#ad9476");
  if (!low) {
    surface(
      model,
      6.38,
      0.794,
      1.58,
      1.63,
      0.78,
      (c) => {
        for (let i = 0; i < 66; i++) {
          c.fillStyle = i % 2 ? "#48312233" : "#e8c79744";
          c.fillRect(0, i * 0.0073, 1, 0.002 + Math.sin(i) * 0.001);
        }
      },
      true,
    );
    for (const z of [-0.65, 0.15])
      for (let i = 0; i < 3; i++)
        box(
          room,
          0,
          0.87 + i * 0.026,
          z,
          0.45,
          0.02,
          0.33,
          i % 2 ? ink : paper,
        );
  }
  for (const [x, z] of [
    [-5, -2.6],
    [2.82, -2.53],
    [6.65, 2.7],
    [-6.6, 2.8],
  ])
    plant(model, x, z);
  box(model, -6.72, 0.38, -1.36, 1.1, 0.68, 3, "#aaa59c", 0.19);
  box(model, -7.13, 0.88, -1.36, 0.35, 0.95, 3, paper, 0.15);
  for (const z of [-2.72, 0])
    box(model, -6.69, 0.7, z, 1.14, 0.61, 0.32, paper, 0.13);
  box(model, -5.41, 0.36, -1.37, 0.83, 0.7, 0.83, ink, 0.27);

  batch(model);
  const lamps: T.PointLight[] = [];
  model.traverse((o) => {
    if (o instanceof T.PointLight) lamps.push(o);
  });
  const power = lamps.map((l) => l.intensity);
  const light = new T.PointLight(lime, 3, 2.9);
  model.add(light);
  const badge = surface(model, 0, 2.42, 0, 1.04, 1.04, (c) => {
    c.fillStyle = lime;
    c.beginPath();
    c.arc(0.5, 0.5, 0.48, 0, 7);
    c.fill();
    c.strokeStyle = ink;
    c.lineWidth = 0.055;
    c.beginPath();
    c.roundRect(0.26, 0.3, 0.48, 0.43, 0.07);
    c.stroke();
    c.stroke(
      new Path2D(
        "M.26 .42H.74 M.38 .22V.36 M.62 .22V.36 M.39 .56L.47 .64L.62 .5",
      ),
    );
  });
  badge.rotation.order = "YXZ";
  badge.rotation.set(-0.45, -0.81, 0);
  const halo = glow(model, 0, 0, 0, 1.78, 1.78, lime);
  halo.rotation.copy(badge.rotation);
  const spark = new T.Mesh(
    new T.SphereGeometry(0.091, 10, 8),
    new T.MeshBasicMaterial({ color: "white" }),
  );
  model.add(spark);
  const targets = sites.map(([x, z]) => {
    const route = group(model),
      outline = group(model, x, 0.02, z + 0.39);
    const front = z > 0;
    const points = [
      [-7.44, 1.25],
      [-4.42, 1.25],
      [-4.42, 0.11],
      [x, 0.11],
      [x, front ? 1.04 : -0.56],
    ].map(([a, b]) => new T.Vector3(a, 0.045, b));
    const path = new T.CurvePath<T.Vector3>();
    let from = points[0];
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i],
        a = p.clone().addScaledVector(from.clone().sub(p).normalize(), 0.17),
        b = p
          .clone()
          .addScaledVector(points[i + 1].clone().sub(p).normalize(), 0.17);
      path.add(new T.LineCurve3(from, a));
      path.add(new T.QuadraticBezierCurve3(a, p, b));
      from = b;
    }
    path.add(new T.LineCurve3(from, points[4]));
    const mat = new T.MeshBasicMaterial({ color: lime });
    const line = new T.Mesh(
      new T.TubeGeometry(path, 128, 0.038, 5, false),
      mat,
    );
    route.add(line);
    const nodes = points.map((p) => {
      const ring = new T.Mesh(new T.TorusGeometry(0.135, 0.031, 6, 22), mat);
      ring.rotation.x = Math.PI / 2;
      ring.position.copy(p);
      route.add(ring);
      return ring;
    });
    const pool = glow(outline, 0, 0.004, 0, 3.85, 3.42, lime);
    for (const side of [-1, 1]) {
      box(outline, side * 1.36, 0.04, 0, 0.036, 0.04, 2.28, lime);
      box(outline, 0, 0.04, side * 1.14, 2.75, 0.04, 0.036, lime);
      box(outline, side * 1.36, 0.46, -1.14, 0.028, 0.87, 0.028, lime);
    }
    box(outline, 0, 0.91, -1.14, 2.75, 0.035, 0.036, lime);
    return { route, outline, line, nodes, path, pool };
  });
  const anchors = sites.map(([x, z]) => new T.Vector3(x, 1, z));
  let old = 0;
  const start = new T.Vector3();
  return {
    model,
    anchors,
    update: (index: number, t: number, f: Frame) => {
      const { time, intro, hover } = f;
      model.position.y = -0.26 * (1 - intro);
      lamps.forEach(
        (l, i) => (l.intensity = power[i] * ease(intro * 2 - i * 0.13)),
      );
      const draw = Math.min(t, ease((intro - 0.24) / 0.65));
      const selected = anchors[index];
      if (old !== index) {
        start.copy(badge.position);
        old = index;
      }
      badge.position.copy(start).lerp(selected, Math.min(1, t * 1.35));
      badge.position.y = 2.38 + 0.085 * Math.sin(time * 2);
      badge.scale.setScalar(ease((intro - 0.74) * 4));
      halo.position.copy(badge.position);
      halo.scale.copy(badge.scale);
      halo.material.opacity = 0.45;
      light.position.copy(badge.position);
      light.position.y = 1.8;
      light.intensity =
        (3.9 + 0.42 * Math.sin(time * 2)) * ease((intro - 0.56) * 2.5);
      targets.forEach(({ route, outline, line, nodes, path, pool }, i) => {
        route.visible = index === i;
        outline.visible = (route.visible && intro > 0.6) || hover === i;
        outline.scale.y = hover === i ? 1.23 : 1;
        pool.material.opacity = hover === i ? 1 : 0.66;
        if (!route.visible) return;
        line.geometry.setDrawRange(0, Math.ceil(draw * 128) * 30);
        const lengths = path.getCurveLengths();
        nodes.forEach(
          (n, j) =>
            (n.visible =
              draw >=
              (j === 0
                ? 0
                : lengths[Math.min(j * 2 - 1, lengths.length - 1)] /
                  path.getLength())),
        );
        path.getPointAt(Math.min(draw, (time * 0.28) % 1), spark.position);
      });
    },
  };
}
