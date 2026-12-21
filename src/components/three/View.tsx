import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as T from "three";
import { dispose, ease } from "./materials";
import { office } from "./office";
import { stack, devices } from "./products";
import type { SceneName } from "./Scene";
import { asset } from "@/lib/site";
type Props = {
  active: boolean;
  name: SceneName;
  index: number;
  hover: number;
  ready: () => void;
  fail: () => void;
  pointer: RefObject<{ x: number; y: number }>;
  controls: RefObject<(HTMLButtonElement | null)[]>;
  root: RefObject<HTMLDivElement | null>;
};
const settings = {
  office: [17.8, -0.81, 0.432, 1],
  stack: [7.45, -Math.PI / 4, 0.33, 0.12],
  devices: [12.55, 0.235, 0.215, 0.65],
};
function quality() {
  const memory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency || 4;
  if (cores <= 4 || memory < 4) return 0;
  return memory < 8 || cores < 8 || matchMedia("(pointer:coarse)").matches
    ? 1
    : 2;
}
type ModelProps = Props & { tier: number; textures?: T.Texture[] };
function Screens(props: ModelProps) {
  const textures = useTexture([
    asset("/projects/worknest-1440.webp"),
    asset("/projects/worknest-390.webp"),
    asset("/projects/worknest-admin.webp"),
    asset("/projects/worknest-org.webp"),
  ]);
  return <Model {...props} textures={textures} />;
}
function Model({
  name,
  index,
  ready,
  hover,
  pointer,
  root,
  controls,
  tier,
  textures,
}: ModelProps) {
  const item = useMemo(
    () =>
      name === "devices"
        ? devices(textures!, tier === 0)
        : name === "office"
          ? office(tier === 0)
          : stack(),
    [name, textures, tier],
  );
  const motion = useRef({
    time: 0,
    x: 0,
    y: 0,
    index,
    transition: 1,
    frames: 0,
    total: 0,
    reported: false,
  });
  useEffect(() => () => dispose(item.model), [item]);
  useFrame(({ camera, size, gl, setDpr, viewport }, delta) => {
    const m = motion.current;
    const dt = Math.min(0.08, delta);
    m.time += dt;
    if (m.index !== index) {
      m.index = index;
      m.transition = 0;
    }
    m.transition = Math.min(1, m.transition + dt * 1.6);
    const el = root.current!;
    const still = location.search.includes("poster=1");
    const time = still ? 2 : m.time;
    const intro = ease(time / 1.75);
    const scroll = T.MathUtils.clamp(Number(el.dataset.progress) || 0, 0, 1);
    const [width, yaw, pitch, y] = settings[name];
    m.x = T.MathUtils.damp(m.x, pointer.current.x, 4, dt);
    m.y = T.MathUtils.damp(m.y, pointer.current.y, 4, dt);
    const angle =
      yaw +
      m.x * 0.061 +
      0.006 * Math.sin(time * 0.62) +
      0.036 * (1 - intro) +
      (name === "office" ? scroll * 0.052 : 0);
    const elevation = pitch - m.y * 0.036 + 0.003 * Math.sin(time * 0.4);
    camera.zoom =
      (size.width / width) * (0.955 + 0.045 * intro + 0.018 * scroll);
    camera.position.setFromSphericalCoords(
      28 - scroll * 1.5,
      Math.PI / 2 - elevation,
      angle,
    );
    camera.position.y += y + scroll * 0.12;
    camera.lookAt(0, y + scroll * 0.12, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    item.update(index, ease(m.transition), {
      time,
      intro,
      hover,
      scroll,
      pointer: m.x,
      low: tier === 0,
    });
    item.model.updateMatrixWorld();
    item.anchors.forEach((v, i) => {
      const button = controls.current[i];
      if (!button) return;
      const p = v.clone().applyMatrix4(item.model.matrixWorld).project(camera);
      button.style.left = 50 + p.x * 50 + "%";
      button.style.top = 50 - p.y * 50 + "%";
    });
    if (!m.reported && time > 0.1) {
      m.reported = true;
      ready();
    }
    if (!still && time > 2) {
      m.total += delta;
      if (++m.frames === 32) {
        if (m.total > 1.07) {
          if (viewport.dpr > 0.85) setDpr(Math.max(0.85, viewport.dpr * 0.8));
          else gl.shadowMap.enabled = false;
        }
        m.total = 0;
        m.frames = 0;
      }
    }
  });
  return <primitive object={item.model} />;
}
export default function View(props: Props) {
  const tier = useMemo(() => quality(), []);
  const shadow = props.name === "office" && tier > 0;
  const resolution = tier === 2 ? 1024 : 512;
  const Content = props.name === "devices" ? Screens : Model;
  return (
    <Canvas
      frameloop={props.active ? "always" : "never"}
      orthographic
      shadows={shadow ? "percentage" : false}
      dpr={[1, [1, 1.25, 1.65][tier]]}
      gl={{ alpha: true, antialias: tier > 0, powerPreference: "low-power" }}
      fallback={null}
      onCreated={({ gl }) => {
        // Error checks force synchronous program links on every material.
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        gl.domElement.addEventListener(
          "webglcontextlost",
          () => {
            if (gl.domElement.isConnected) props.fail();
          },
          { once: true },
        );
      }}
    >
      <hemisphereLight args={["#fffafa", "#938d88", 1.11]} />
      <directionalLight
        position={[-4, 10, 5]}
        intensity={1.68}
        castShadow={shadow}
        shadow-mapSize={[resolution, resolution]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-normalBias={0.024}
      />
      {tier > 0 && (
        <directionalLight
          position={[7, 7, -2]}
          intensity={0.75}
          color="#fff0d7"
        />
      )}
      <Content {...props} tier={tier} />
    </Canvas>
  );
}
