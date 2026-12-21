"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
export function Preferences() {
  const [paused, set] = useState(false);
  const [message, say] = useState("");
  useEffect(() => {
    const root = document.documentElement;
    const update = () => set(root.hasAttribute("data-paused"));
    update();
    root.addEventListener("motionchange", update);
    return () => root.removeEventListener("motionchange", update);
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      say("Email copied");
    } catch {
      say(profile.email);
    }
  }
  return (
    <div className="preferences">
      <button onClick={copy}>Copy email</button>
      <span role="status">{message}</span>
      <button
        aria-pressed={paused}
        onClick={() => {
          const page = document.documentElement;
          page.toggleAttribute("data-paused");
          page.dispatchEvent(new Event("motionchange"));
        }}
      >
        {paused ? "Resume motion" : "Pause motion"}
      </button>
    </div>
  );
}
