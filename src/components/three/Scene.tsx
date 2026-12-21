"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
const View = dynamic(() => import("./View"), { ssr: false });
const scenes = {
  office: Array.from(
    { length: 5 },
    (_, i) => "Desk " + (3001 + i) + " · Shared workspace",
  ),
  stack: [
    "Infrastructure · Cloud services, APIs and automation",
    "Database · SQL Server, PostgreSQL, Firebase",
    "Backend · ASP.NET Core, REST APIs",
    "Frontend · Angular, React, React Native",
  ],
  devices: ["WorkNest · Admin preview with sample data", "WorkNest · Phone"],
};
export type SceneName = keyof typeof scenes;
class Boundary extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Scene({ name }: { name: SceneName }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [index, select] = useState(name === "office" ? 0 : -1);
  const [hover, setHover] = useState(-1);
  const [detail, show] = useState(-1);
  const pointer = useRef({ x: 0, y: 0 });
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    if (detail < 0) return;
    const timeout = setTimeout(() => show(-1), 2600);
    return () => clearTimeout(timeout);
  }, [detail]);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) return;
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    function sync() {
      const motion =
        !reduced.matches &&
        !document.documentElement.hasAttribute("data-paused");
      const enabled = visible && motion && !document.hidden;
      setActive(enabled);
      if (enabled) setMounted(true);
      if (!motion) {
        setMounted(false);
        setReady(false);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(root.current!);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    document.documentElement.addEventListener("motionchange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      document.documentElement.removeEventListener("motionchange", sync);
    };
  }, []);
  const live = ready && active && !failed;
  const labels =
    name === "devices"
      ? [
          index === 0
            ? "Dashboard · Sample data"
            : index === 2
              ? "Staff org chart · Sample data"
              : "Show admin dashboard",
          scenes.devices[1],
        ]
      : scenes[name];
  const current = hover >= 0 ? hover : detail;
  return (
    <div
      ref={root}
      data-scene={name}
      data-live={live}
      className={"scene " + name}
      role={live ? "group" : "img"}
      aria-label={
        name === "office"
          ? "WorkNest office booking demonstration"
          : labels.join(", ")
      }
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const r = e.currentTarget.getBoundingClientRect();
          pointer.current = {
            x: (2 * (e.clientX - r.left)) / r.width - 1,
            y: (2 * (e.clientY - r.top)) / r.height - 1,
          };
        }
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
        setHover(-1);
      }}
    >
      {mounted && !failed && (
        <Boundary fail={() => setFailed(true)}>
          <View
            active={active}
            name={name}
            index={index}
            hover={hover}
            pointer={pointer}
            root={root}
            controls={controls}
            ready={() => setReady(true)}
            fail={() => setFailed(true)}
          />
        </Boundary>
      )}
      {live &&
        labels.map((label, i) => (
          <button
            key={i}
            ref={(el) => {
              controls.current[i] = el;
            }}
            type="button"
            aria-label={label}
            aria-pressed={
              index === i || (name === "devices" && i === 0 && index === 2)
            }
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(i);
            }}
            onPointerLeave={() => setHover(-1)}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) setHover(i);
            }}
            onBlur={() => setHover(-1)}
            onClick={() => {
              select(
                name === "devices" && i === 0
                  ? index === 0
                    ? 2
                    : index === 2
                      ? -1
                      : 0
                  : name !== "office" && index === i
                    ? -1
                    : i,
              );
              show(i);
            }}
          />
        ))}
      {live && (
        <span className="scene-label" role="status">
          {current >= 0 ? labels[current] : ""}
        </span>
      )}
    </div>
  );
}
