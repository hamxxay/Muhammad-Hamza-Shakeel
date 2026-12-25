import * as T from "three";
import {
  box,
  glow,
  group,
  lime,
  surface,
  type Frame,
} from "./materials";
export function stack() {
  const model = new T.Group();
  const plates = [-1, 0, 1, 2].map((i) => {
    const layer = group(model);
    glow(layer, 0, -0.26, 0, 4.9, 4.9, lime);
    box(layer, 0, -0.137, 0, 3.98, 0.058, 3.98, lime, 0.028, 0.96);
    box(layer, 0, 0, 0, 4, 0.31, 4, "#8d9882", 0.15, 0.52);
    box(layer, 0, 0.085, 0, 3.92, 0.16, 3.92, "#15191a", 0.08, 1);
    surface(
      layer,
      0,
      0.175,
      0,
      3.85,
      3.85,
      (c) => {
        const shade = c.createLinearGradient(0, 0, 1, 0.85);
        for (const [n, col] of [
          "#ffffff50",
          "#ffffff00",
          "#ffffff12",
          "#d0ff0066",
        ].entries())
          shade.addColorStop(n / 3, col);
        c.fillStyle = shade;
        c.beginPath();
        c.roundRect(0, 0, 1, 1, 0.04);
        c.fill();
      },
      true,
    );
    const icon = surface(layer, -0.45, 0.48, 0.45, 1.04, 1.04, (c) => {
      c.strokeStyle = "white";
      c.lineWidth = 0.05;
      c.lineCap = "round";
      c.lineJoin = "round";
      if (i === 2)
        c.stroke(
          new Path2D(
            "M.26 .32 L.03 .5 .26 .68 M.6 .2 L.4 .8 M.74 .32 L.97 .5 .74 .68",
          ),
        );
      if (i === 1)
        c.stroke(
          new Path2D(
            "M.15 .22H.85V.45H.15Z M.15 .55H.85V.78H.15Z M.25 .33H.34 M.25 .66H.34",
          ),
        );
      if (i === 0) {
        for (const y of [0.25, 0.49, 0.73]) {
          c.beginPath();
          c.ellipse(
            0.5,
            y,
            0.32,
            0.125,
            0,
            0,
            y === 0.25 ? Math.PI * 2 : Math.PI,
          );
          c.stroke();
        }
        c.stroke(new Path2D("M.18 .25V.73 M.82 .25V.73"));
      }
      if (i === -1)
        c.stroke(
          new Path2D(
            "M.25 .76 C.01 .76 .01 .43 .22 .41 C.31 .1 .72 .16 .75 .42 C1 .42 1 .76 .75 .76 Z",
          ),
        );
    });
    icon.renderOrder = 4;
    icon.material.depthTest = false;
    icon.position.set(-0.55, 0.42, 0.55);
    icon.rotation.order = "YXZ";
    icon.rotation.set(-0.37, -Math.PI / 4, 0);
    return layer;
  });
  const anchors = plates.map(() => new T.Vector3());
  return {
    model,
    anchors,
    update: (index: number, t: number, f: Frame) => {
      plates.forEach((p, i) => {
        const k = i - 1.5;
        p.position.y =
          k * (0.44 + 1.06 * f.intro * (1 - f.scroll)) +
          0.047 * Math.sin(f.time * (1 + i * 0.12) + i);
        p.rotation.y =
          k * 0.18 * (1 - f.intro) + Math.sin(f.time * 0.51 + i) * 0.023;
        const active = i === f.hover || index === i;
        p.scale.lerp(new T.Vector3().setScalar(active ? 1.048 : 1), 0.12);
        const glow = p.children[0] as T.Mesh<
          T.PlaneGeometry,
          T.MeshBasicMaterial
        >;
        glow.material.opacity = active ? 0.95 : 0.66 - f.scroll * 0.35;
        anchors[i].copy(p.position);
        anchors[i].y += 0.15;
      });
    },
  };
}
