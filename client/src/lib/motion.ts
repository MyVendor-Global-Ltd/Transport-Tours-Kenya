import { useEffect } from "react";

/** Scroll reveals and a light hero parallax. Content stays visible without JS or with reduced motion. */
export function useMotion(path: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(element => {
      // Whatever is already on screen is left alone, so nothing flashes on load.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      const siblings = Array.from(element.parentElement?.children ?? []);
      element.style.setProperty("--delay", `${Math.min(siblings.indexOf(element), 5) * 80}ms`);
      element.classList.add("will-reveal");
      observer.observe(element);
    });

    // Parallax only on larger screens with a mouse: phones stay still and fast.
    let frame = 0;
    const layers = window.matchMedia("(min-width: 900px) and (hover: hover)").matches ? Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")) : [];
    const move = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => layers.forEach(layer => {
        const box = layer.parentElement!.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        layer.style.transform = `translate3d(0, ${(box.top + box.height / 2 - window.innerHeight / 2) * -0.08}px, 0)`;
      }));
    };
    if (layers.length) { move(); window.addEventListener("scroll", move, { passive: true }); }
    return () => { observer.disconnect(); window.removeEventListener("scroll", move); cancelAnimationFrame(frame); };
  }, [path]);
}
