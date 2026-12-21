import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ease = "power3.out";
export function choreograph(main: HTMLElement) {
  const all = (q: string) => Array.from(main.querySelectorAll<HTMLElement>(q));
  function rise(targets: Element[], trigger: Element) {
    if (!targets.length) return;
    gsap.from(targets, {
      opacity: 0,
      y: 22,
      stagger: 0.07,
      ease,
      duration: 0.72,
      clearProps: "opacity,transform",
      scrollTrigger: { trigger, start: "top 94%", once: true },
    });
  }
  for (const node of all("hr")) {
    gsap.from(node, {
      scaleX: 0,
      transformOrigin: "left",
      ease,
      duration: 0.92,
      scrollTrigger: { trigger: node, start: "top 97%", once: true },
    });
  }
  for (const node of all("[data-title], .contact h2")) {
    gsap.from(node.querySelectorAll(".mask>span"), {
      yPercent: 106,
      opacity: 0,
      duration: 0.85,
      ease,
      stagger: 0.09,
      scrollTrigger: { trigger: node, start: "top 94%", once: true },
    });
  }
  for (const node of all(
    ".feature>div:last-child,.credentials>div,.study section,.job summary,.row",
  )) {
    rise(Array.from(node.children), node);
  }
  for (const node of all(".job")) {
    gsap.fromTo(
      node,
      { "--line-progress": "0%" },
      {
        "--line-progress": "100%",
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top 80%",
          end: "bottom 72%",
          scrub: true,
        },
      },
    );
  }
  const study = main.querySelector(".study");
  if (study)
    rise(
      Array.from(study.querySelectorAll(":scope>h1,:scope>.lead,:scope>small")),
      study,
    );
  for (const node of all(".study figure,.diagram")) {
    gsap.from(node, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.8,
      ease,
      scrollTrigger: { trigger: node, start: "top 91%", once: true },
    });
  }
  for (const cta of all(".contact h2 a"))
    gsap.from(cta, {
      scale: 0.55,
      opacity: 0,
      delay: 0.3,
      duration: 0.55,
      ease,
      scrollTrigger: { trigger: cta, start: "top 96%", once: true },
    });
  const office = main.querySelector<HTMLElement>(".office");
  const stack = main.querySelector<HTMLElement>(".stack");
  const devices = main.querySelector<HTMLElement>(".feature .devices");
  if (office) {
    gsap.to(".hero small", {
      opacity: 0,
      y: -18,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "70% top",
        scrub: true,
      },
    });
    ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        office.dataset.progress = String(self.progress);
      },
    });
  }
  if (stack) {
    gsap.fromTo(
      all("#about p span"),
      { color: "#858a92" },
      {
        color: (_, el) => (el.dataset.key === "true" ? "#daff58" : "#f5f5f5"),
        stagger: 0.066,
        duration: 0.2,
        scrollTrigger: {
          trigger: "#about p",
          start: "top 87%",
          end: "center 52%",
          scrub: 0.25,
        },
      },
    );
    const set = (st: ScrollTrigger) => {
      stack.dataset.progress = String(0.84 * (1 - st.progress));
    };
    ScrollTrigger.create({
      trigger: stack,
      start: "top 96%",
      end: "center 55%",
      onUpdate: set,
      onRefresh: set,
    });
  }
  if (devices) {
    const set = (st: ScrollTrigger) => {
      devices.dataset.progress = String(st.progress);
    };
    ScrollTrigger.create({
      trigger: devices,
      start: "top 96%",
      end: "bottom 34%",
      onUpdate: set,
      onRefresh: set,
    });
  }
}
export function desktop() {
  const page = document.documentElement;
  const dot = document.querySelector<HTMLElement>(".cursor-dot")!,
    ring = document.querySelector<HTMLElement>(".cursor-ring")!;
  const x = gsap.quickTo(ring, "x", { duration: 0.19, ease: "power2.out" }),
    y = gsap.quickTo(ring, "y", { duration: 0.19, ease: "power2.out" });
  const dx = gsap.quickSetter(dot, "x", "px"),
    dy = gsap.quickSetter(dot, "y", "px");
  let last: HTMLElement | null = null;
  const hide = () => {
    page.classList.remove("pointer");
    if (last) last.style.translate = "";
    last = null;
  };
  function move(e: PointerEvent) {
    const node = e.target as Element;
    if (
      e.pointerType !== "mouse" ||
      node.closest("input,textarea,dialog,[contenteditable]") ||
      (!node.closest("a,button,summary") && node.closest("p,h1,h2,h3"))
    )
      return hide();
    if (!page.classList.contains("pointer")) {
      gsap.set(ring, { x: e.clientX, y: e.clientY });
      page.classList.add("pointer");
    }
    dx(e.clientX);
    dy(e.clientY);
    x(e.clientX);
    y(e.clientY);
    ring.dataset.mode = node.closest(".row,.feature .accent")
      ? "view"
      : node.closest("a,button,summary")
        ? "link"
        : "";
    const target = node.closest<HTMLElement>(
      ".action,[download],nav a:last-child,.feature a,.contact a,.bottom a:last-of-type",
    );
    if (last !== target && last) last.style.translate = "";
    last = target;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.translate =
      (e.clientX - rect.left - rect.width / 2) * 0.075 +
      "px " +
      (e.clientY - rect.top - rect.height / 2) * 0.11 +
      "px";
  }
  window.addEventListener("pointermove", move);
  page.addEventListener("pointerleave", hide);
  window.addEventListener("blur", hide);
  return () => {
    hide();
    window.removeEventListener("pointermove", move);
    page.removeEventListener("pointerleave", hide);
    window.removeEventListener("blur", hide);
  };
}
export function wave(main: HTMLElement) {
  const contact = main.querySelector<HTMLElement>(".contact");
  if (!contact) return () => {};
  const lines = Array.from(contact.querySelectorAll("path"));
  let target = 0,
    offset = 0,
    phase = 0,
    active = false;
  function tick(_: number, dt: number) {
    if (document.hidden || document.documentElement.hasAttribute("data-paused"))
      return;
    phase += Math.min(60, dt) * 0.00056;
    offset += (target - offset) * 0.062;
    lines.forEach((line, i) => {
      if (innerWidth < 760 && i % 2) return;
      const bend = 30 * Math.sin(phase + i * 0.095);
      const crest = 42 * Math.cos(phase * 0.78 - i * 0.072);
      line.setAttribute(
        "d",
        `M0 235 C220 ${105 + i * 5 + bend} 260 ${245 - i * 2 + offset} 390 ${212 - i * 3 + bend * 0.5} S520 ${-24 + i * 6 + crest + offset} 740 ${22 + i * 5 + crest}`,
      );
    });
  }
  const watch = new IntersectionObserver(([entry]) => {
    if (active === entry.isIntersecting) return;
    active = entry.isIntersecting;
    if (active) gsap.ticker.add(tick);
    else gsap.ticker.remove(tick);
  });
  watch.observe(contact);
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse")
      target = (e.clientX / innerWidth - 0.5) * 100;
  };
  const leave = () => {
    target = 0;
  };
  contact.addEventListener("pointermove", move);
  contact.addEventListener("pointerleave", leave);
  return () => {
    watch.disconnect();
    gsap.ticker.remove(tick);
    contact.removeEventListener("pointermove", move);
    contact.removeEventListener("pointerleave", leave);
  };
}
