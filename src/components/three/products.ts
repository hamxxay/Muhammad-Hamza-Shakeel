import * as T from "three";
import {
  box,
  glow,
  group,
  lime,
  surface,
  batch,
  type Frame,
  ease,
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
function display(g: T.Group, w: number, h: number, map: T.Texture) {
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const shape = new T.Shape();
  const radius = w < 2 ? 0.094 : 0.032;
  const x = w / 2,
    y = h / 2;
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.quadraticCurveTo(x, -y, x, -y + radius);
  shape.lineTo(x, y - radius);
  shape.quadraticCurveTo(x, y, x - radius, y);
  shape.lineTo(-x + radius, y);
  shape.quadraticCurveTo(-x, y, -x, y - radius);
  shape.lineTo(-x, -y + radius);
  shape.quadraticCurveTo(-x, -y, -x + radius, -y);
  const geometry = new T.ShapeGeometry(shape);
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5);
  const plane = new T.Mesh(geometry, new T.MeshBasicMaterial({ map }));
  plane.position.z = 0.112;
  g.add(plane);
  plane.userData.cached = true;
  return plane;
}
export function devices(textures: T.Texture[], low: boolean) {
  for (const texture of textures) {
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = low ? 2 : 4;
    texture.needsUpdate = true;
  }
  const model = new T.Group();
  glow(model, 0, -2.17, 0, 14, 8);
  const laptop = group(model, 0.66, -1.84, -0.2);
  box(laptop, 0, 0, 0, 8, 0.24, 4.75, "#7a7d80", 0.11);
  box(laptop, 0, 0.13, 0.04, 7.92, 0.05, 4.58, "#44464b", 0.025);
  box(laptop, 0, 0.17, 1.39, 2.56, 0.018, 1.46, "#57595c");
  for (let j = 0; j < (low ? 4 : 5); j++)
    for (let i = 0; i < 15; i++)
      box(
        laptop,
        (i - 7) * 0.437,
        0.19,
        -1.67 + j * 0.43,
        0.39,
        0.059,
        0.37,
        "#111315",
        0.025,
      );
  box(laptop, 0, 0.18, -2.12, 6.9, 0.23, 0.21, "#1b1c1e", 0.09);
  const lid = group(laptop, 0, 0.12, -2.16);
  lid.rotation.x = -0.19;
  const panel = group(lid, 0, 2.64, 0);
  box(panel, 0, 0, 0, 8, 5.28, 0.2, "#74767a", 0.09);
  box(panel, 0, 0, 0.09, 7.94, 5.22, 0.04, "#08090a", 0.019);
  const screen = display(panel, 7.58, 4.83, textures[0]);
  const phone = group(model, -3, -0.05, 2.57);
  phone.rotation.set(-0.2, 0.06, -0.14);
  box(phone, 0, 0, 0, 2.03, 4.12, 0.21, "#969797", 0.1);
  box(phone, 0, 0, 0.07, 1.98, 4.07, 0.08, "#070708", 0.04);
  display(phone, 1.87, 3.86, textures[1]);
  box(phone, 0, 1.83, 0.13, 0.63, 0.12, 0.03, "#000000", 0.015);
  const origin = laptop.position.clone();
  laptop.position.set(0, 0, 0);
  batch(laptop);
  laptop.position.copy(origin);
  const anchors = [new T.Vector3(1, 1, 0), new T.Vector3(-3, 0, 2.57)];
  return {
    model,
    anchors,
    update: (index: number, t: number, f: Frame) => {
      const focus = index === 1 ? t : 0;
      const stage = index === -1 && f.scroll > 0.56 && f.scroll < 0.87;
      screen.material.map =
        index === 0 || stage
          ? textures[2]
          : index === 2
            ? textures[3]
            : textures[0];
      const fade =
        index === -1
          ? Math.min(
              1,
              Math.abs(f.scroll - 0.56) * 18,
              Math.abs(f.scroll - 0.87) * 18,
            )
          : 1;
      screen.material.color.setScalar((0.56 + 0.44 * t) * (0.6 + 0.4 * fade));
      const separate = Math.sin(f.scroll * Math.PI);
      phone.position.z = 2.57 + separate * 0.44;
      laptop.position.x = 0.66 + (1 - f.intro) * 0.42;
      const delay = ease((f.intro - 0.22) / 0.78);
      phone.position.x = -3 + focus * 0.87 + f.pointer * 0.17 - separate * 0.21;
      phone.position.y =
        -0.05 +
        0.068 * Math.sin(f.time * 1.31) -
        0.53 * (1 - delay) +
        0.3 * f.scroll;
      phone.scale.setScalar(
        (1 + focus * 0.17 + (f.hover === 1 ? 0.025 : 0)) * delay,
      );
      phone.rotation.z = -0.14 + focus * 0.14;
      laptop.rotation.y = -0.12 + 0.27 * (1 - f.intro) + focus * 0.09;
      laptop.position.y =
        -1.84 + 0.04 * Math.sin(f.time) - 0.24 * (1 - f.intro);
      laptop.scale.setScalar(1 + (f.hover === 0 ? 0.013 : 0));
    },
  };
}
