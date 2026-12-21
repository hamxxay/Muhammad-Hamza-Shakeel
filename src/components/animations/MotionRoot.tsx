"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { choreograph, desktop, wave } from "./effects";
import { base } from "@/lib/site";

export function MotionRoot() {
  const path = usePathname();
  const last = useRef("");
  const origin = useRef<{ y: number; slug: string } | null>(null);
  const back = useRef(false);
  useLayoutEffect(() => {
    const pop = () => {
      back.current = true;
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const header = document.querySelector("header")!;
    const main = document.querySelector("main")!;
    const progress = document.querySelector<HTMLElement>(".progress")!;
    const page = document.documentElement;
    const routeChanged = last.current && last.current !== path;
    last.current = path;
    const restore = path === "/" && back.current && origin.current;
    back.current = false;
    let lenis: Lenis | undefined;
    const mm = gsap.matchMedia();
    const listeners = new AbortController();
    const { signal } = listeners;
    let y = scrollY,
      previous = scrollY,
      dir = 0;
    let sections: HTMLElement[] = [];
    let height = 0;
    const links = Array.from(
      header.querySelectorAll<HTMLAnchorElement>('nav a[href*="#"]'),
    );
    function track() {
      const top = Math.max(0, scrollY),
        max = page.scrollHeight - innerHeight;
      progress.style.transform =
        "scaleX(" + (max > 0 ? Math.min(top / max, 1) : 0) + ")";
      header.classList.toggle("scrolled", top > 10);
      const direction = Math.sign(top - previous);
      if (direction && direction !== dir) {
        y = previous;
        dir = direction;
      }
      if (top < height || top - y < -14) header.classList.remove("away");
      else if (top - y > 74 && !header.querySelector(":focus-visible"))
        header.classList.add("away");
      previous = top;
      const active =
        path !== "/"
          ? "work"
          : top >= max - 4
            ? "contact"
            : sections
                .filter((s) => s.offsetTop <= top + height + innerHeight * 0.19)
                .at(-1)?.id;
      for (const link of links) {
        if (link.hash === "#" + active)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
    function measure() {
      height = header.offsetHeight;
      sections = Array.from(
        main.querySelectorAll<HTMLElement>("#about,#work,#experience,#contact"),
      );
      lenis?.resize();
      ScrollTrigger.refresh();
      track();
    }
    let timer = 0;
    function queue() {
      clearTimeout(timer);
      timer = window.setTimeout(measure, 155);
    }
    const observer = new ResizeObserver(queue);
    observer.observe(main);
    observer.observe(header);
    document.fonts.ready.then(() => {
      if (!signal.aborted) queue();
    });
    main.addEventListener("load", queue, { capture: true, signal });
    window.addEventListener("scroll", track, { passive: true, signal });
    window.addEventListener("resize", queue, { signal });
    const fromProject = restore;
    const frame = requestAnimationFrame(() => {
      if (fromProject) {
        window.scrollTo(0, fromProject.y);
        main
          .querySelector<HTMLElement>(
            fromProject.slug === "worknest"
              ? ".feature a"
              : '[data-preview="' + fromProject.slug + '"]',
          )
          ?.focus({ preventScroll: true });
      } else if (routeChanged && !location.hash && !path.endsWith("/")) {
        window.scrollTo(0, 0);
        const heading = main.querySelector("h1");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }
      measure();
    });
    function navigate(e: MouseEvent) {
      if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const a = (e.target as Element).closest("a");
      if (
        !a ||
        a.origin !== location.origin ||
        a.target ||
        a.hasAttribute("download")
      )
        return;
      const route = a.pathname.slice(base.length) || "/";
      if (route !== path) {
        back.current = a.hasAttribute("data-back");
        if (path === "/" && route.startsWith("/projects/")) {
          origin.current = { y: scrollY, slug: route.split("/").pop()! };
        }
        return;
      }
      const target = document.getElementById(a.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, "", a.hash);
      const dest =
        target === document.body
          ? 0
          : Math.max(0, scrollY + target.getBoundingClientRect().top - height);
      const focus =
        target === document.body ? header.querySelector("a")! : target;
      if (focus === target) target.tabIndex = -1;
      a.closest("dialog")?.close();
      focus.focus({ preventScroll: true });
      if (lenis)
        lenis.scrollTo(dest, {
          duration: 0.86,
          easing: (t) => 1 - (1 - t) ** 4,
        });
      else
        window.scrollTo({
          top: dest,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
    }
    document.addEventListener("click", navigate, { capture: true, signal });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const smooth = new Lenis({
        autoRaf: false,
        lerp: 0.14,
        syncTouch: false,
        prevent: (node) => !!node.closest("dialog"),
      });
      lenis = smooth;
      const tick = (time: number) => smooth.raf(time * 1000);
      gsap.ticker.add(tick);
      smooth.on("scroll", ScrollTrigger.update);
      if (routeChanged)
        gsap.fromTo(
          ".curtain",
          { scaleY: 1 },
          { scaleY: 0, duration: 0.48, ease: "power4.inOut" },
        );
      choreograph(main);
      const stopWave = wave(main);
      return () => {
        stopWave();
        gsap.ticker.remove(tick);
        smooth.destroy();
        lenis = undefined;
      };
    });
    mm.add(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      desktop,
    );
    track();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer.disconnect();
      listeners.abort();
      mm.revert();
      header.classList.remove("away");
    };
  }, [path]);
  return (
    <div aria-hidden className="effects">
      <div className="progress" />
      <div className="curtain" />
      <div className="cursor-dot" />
      <div className="cursor-ring">
        <span>View ↗</span>
      </div>
    </div>
  );
}
