import { useEffect } from "react";
declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    Lenis: any;
    L: any;
    smooth?: any;
  }
}
function script(path: string) {
  return new Promise<void>((ok, fail) => {
    const el = document.createElement("script");
    el.src = "https://cdn.jsdelivr.net/npm/" + path;
    el.async = true;
    el.onload = () => ok();
    el.onerror = fail;
    document.head.appendChild(el);
  });
}
export const reduce = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
let motionPromise: Promise<void[]> | undefined,
  leaflet: Promise<void> | undefined;
export function loadMap() {
  if (!leaflet) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);
    leaflet = script("leaflet@1.9.4/dist/leaflet.js").catch(() => {
      leaflet = undefined;
    });
  }
  return leaflet;
}
export function scrollToPlace(id: string) {
  const node = document.getElementById(id);
  if (!node) return;
  const top = Math.max(
    0,
    node.getBoundingClientRect().top + scrollY - (id === "start" ? 0 : 65),
  );
  if (window.smooth)
    window.smooth.scrollTo(top, {
      duration: Math.min(1.45, Math.max(0.52, Math.abs(top - scrollY) / 3500)),
      force: true,
    });
  else window.scrollTo({ top, behavior: reduce() ? "instant" : "smooth" });
}
const clamp = (v: number) => Math.max(0, Math.min(1, v));
export function useMotion(
  compact: boolean,
  branch: string,
  focus: (d: number) => void,
) {
  useEffect(() => {
    let live = true,
      ctx: any,
      raf = 0,
      enhanced = false,
      media = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const dayEls = Array.from(
      document.querySelectorAll<HTMLElement>(".chapter"),
    );
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav]"),
    );
    const stages = Array.from(
      document.querySelectorAll<HTMLElement>(".journey-stage"),
    );
    const scenes = Array.from(document.querySelectorAll<HTMLElement>(".scene"));
    const views = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("landed");
            observer.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -4% 0px" },
    );
    views.forEach((e) => {
      if (!compact && !reduce()) e.classList.add("waiting");
      observer.observe(e);
    });
    function paint() {
      raf = 0;
      const h = innerHeight,
        y = scrollY,
        progress = y / Math.max(1, root.scrollHeight - h);
      root.style.setProperty("--read", String(progress));
      root.classList.toggle("inside-days", navDay());
      function navDay() {
        return (
          !compact &&
          dayEls.some((e) => {
            const r = e.getBoundingClientRect();
            return r.top < 90 && r.bottom > 90;
          })
        );
      }
      root.classList.toggle("scrolled", compact || y > Math.min(85, h * 0.09));
      const nav = sections
        .filter((el) => el.getBoundingClientRect().top < h * 0.39)
        .pop()?.dataset.nav;
      document
        .querySelectorAll<HTMLElement>("[data-link]")
        .forEach((el) =>
          el.classList.toggle("current", el.dataset.link === nav),
        );
      if (compact) return;
      const day = dayEls.find((e) => {
        const r = e.getBoundingClientRect();
        return r.top < h * 0.47 && r.bottom >= h * 0.47;
      });
      if (day) focus(Number(day.dataset.day));
      if (media.matches) return;
      root.style.setProperty("--intro", String(clamp(y / h)));
      for (const s of scenes) {
        const rect = s.getBoundingClientRect();
        if (rect.top >= h || rect.bottom <= 0) continue;
        s.style.setProperty(
          "--phase",
          String(clamp((h - rect.top) / (h + rect.height))),
        );
      }
      for (const stage of stages) {
        const r = stage.getBoundingClientRect();
        if (r.top > h || r.bottom < 0) continue;
        const p = clamp((h * 0.75 - r.top) / (r.height - h * 0.5));
        stage.style.setProperty("--p", String(p));
        const line = stage.querySelector<SVGPathElement>(".arc")!;
        const len = line.getTotalLength(),
          travel = clamp(p * 1.42 - 0.1),
          pt = line.getPointAtLength(len * travel);
        const pt2 = line.getPointAtLength(Math.min(len, len * travel + 1));
        const angle =
          travel === 1
            ? stage.classList.contains("homeward")
              ? 90
              : 190
            : (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI + 45;
        const mask = stage.querySelector<SVGRectElement>(".route-mask")!;
        const back = stage.classList.contains("homeward");
        mask.setAttribute("x", String(back ? 0 : pt.x));
        mask.setAttribute("width", String(back ? pt.x : 820 - pt.x));
        line.style.strokeDasharray = ".012 .009";
        line.style.strokeDashoffset = String(-travel * 0.1);
        stage
          .querySelector(".airplane")!
          .setAttribute(
            "transform",
            "translate(" + pt.x + " " + pt.y + ") rotate(" + angle + ")",
          );
      }
      const food = document.querySelector<HTMLElement>(".food-track");
      const row = food?.querySelector<HTMLElement>(".dishes");
      if (food && row && food.offsetHeight > h * 1.4 && !enhanced) {
        const p = clamp(
          -food.getBoundingClientRect().top / (food.offsetHeight - h),
        );
        row.style.transform =
          "translate3d(" + p * (row.scrollWidth - row.clientWidth) + "px,0,0)";
      }
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(paint);
    }
    function setup() {
      if (
        !live ||
        compact ||
        media.matches ||
        !window.ScrollTrigger ||
        !window.gsap
      )
        return;
      const { gsap, ScrollTrigger, Lenis } = window;
      gsap.registerPlugin(ScrollTrigger);
      if (Lenis && !matchMedia("(pointer: coarse)").matches) {
        window.smooth = new Lenis({
          autoRaf: true,
          lerp: 0.11,
          anchors: false,
          prevent: (el: HTMLElement) =>
            !!el.closest("dialog,.map-canvas,.dishes-clip,textarea,select"),
        });
        window.smooth.on("scroll", ScrollTrigger.update);
      }
      ctx = gsap.context(() => {
        gsap.utils.toArray(".chapter").forEach((el: HTMLElement) => {
          gsap.from(el.querySelectorAll(".stop"), {
            scrollTrigger: {
              trigger: el.querySelector(".timeline"),
              start: "top 96%",
              once: true,
            },
            duration: 0.65,
            y: 21,
            opacity: 0.15,
            stagger: 0.055,
            ease: "power2.out",
          });
        });
        gsap.utils
          .toArray(".boarding")
          .forEach((el: HTMLElement, i: number) =>
            gsap.from(el, {
              scrollTrigger: {
                trigger: el,
                start: "top 105%",
                end: "center 68%",
                scrub: 0.55,
              },
              x: i ? 85 : -85,
              y: 50,
              rotate: i ? 9 : -9,
              opacity: 0.25,
            }),
          );
        const mm = gsap.matchMedia();
        mm.add(
          "(min-width: 960px) and (min-height: 740px) and (pointer: fine)",
          () => {
            const row = document.querySelector<HTMLElement>(".dishes")!;
            enhanced = true;
            gsap.fromTo(
              row,
              { x: 0 },
              {
                x: () => row.scrollWidth - row.clientWidth,
                ease: "none",
                scrollTrigger: {
                  trigger: ".food-track",
                  start: "top top",
                  end: "bottom bottom",
                  invalidateOnRefresh: true,
                  scrub: 0.2,
                },
              },
            );
            return () => {
              enhanced = false;
              row.style.transform = "";
              schedule();
            };
          },
        );
      });
      ScrollTrigger.refresh();
    }
    function reset() {
      window.smooth?.destroy();
      window.smooth = undefined;
      ctx?.revert();
      ctx = undefined;
      enhanced = false;
      views.forEach((e) => e.classList.add("landed"));
      if (!media.matches && !compact) start();
      schedule();
    }
    function start() {
      motionPromise ??= Promise.all([
        script("gsap@3.13.0/dist/gsap.min.js").then(() =>
          script("gsap@3.13.0/dist/ScrollTrigger.min.js"),
        ),
        script("lenis@1.3.11/dist/lenis.min.js").catch(() => {}),
      ]);
      motionPromise.then(setup).catch(() => {});
    }
    if (!compact && !media.matches) start();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", reset);
    paint();
    return () => {
      live = false;
      ctx?.revert();
      window.smooth?.destroy();
      window.smooth = undefined;
      cancelAnimationFrame(raf);
      observer.disconnect();
      media.removeEventListener("change", reset);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [compact, branch, focus]);
}
