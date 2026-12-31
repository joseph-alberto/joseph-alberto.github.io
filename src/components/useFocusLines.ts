"use client";
import { useEffect } from "react";
import { focusLine } from "./Journey";

/** Lines marked `data-ln` are sharp near the middle of the screen and blur away towards its edges. `data-ln="up"` only fades on the way out. */
export const useFocusLines = () => {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let lines: { el: HTMLElement; y: number; up: boolean }[] = [];
        let raf = 0;

        const paint = () => {
            raf = 0;
            const height = window.innerHeight;
            const focus = focusLine();
            const mid = window.scrollY + height * focus;
            for (const line of lines) {
                const away = line.y - mid;
                const reach = height * (away < 0 ? focus : 1 - focus);
                const far = line.up && away > 0 ? 0 : Math.abs(away) / reach;
                const t = Math.min(1, Math.max(0, (far - 0.5) / 0.48));
                const k = t * t * (3 - 2 * t);
                line.el.style.opacity = (1 - k).toFixed(3);
                line.el.style.filter = k > 0.01 ? `blur(${(k * 7).toFixed(1)}px)` : "";
            }
        };
        const ask = () => {
            if (!raf) raf = requestAnimationFrame(paint);
        };
        const measure = () => {
            lines = Array.from(document.querySelectorAll<HTMLElement>("[data-ln]")).map((el) => {
                const box = el.getBoundingClientRect();
                return { el, y: box.top + window.scrollY + box.height / 2, up: el.dataset.ln === "up" };
            });
            ask();
        };

        const sizes = new ResizeObserver(measure);
        sizes.observe(document.body);
        window.addEventListener("scroll", ask, { passive: true });
        return () => {
            sizes.disconnect();
            window.removeEventListener("scroll", ask);
            cancelAnimationFrame(raf);
            lines.forEach(({ el }) => {
                el.style.opacity = "";
                el.style.filter = "";
            });
        };
    }, []);
};
