"use client";
import { useEffect, useRef } from "react";

type Props = { name: string; className?: string };

const FRAME_MS = 350;

/** Pen drawing from public/drawings. Each line has three hand-drawn shapes that take turns, so it looks alive. */
const Drawing = ({ name, className = "" }: Props) => {
    const box = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = box.current;
        if (!el) return;
        const abort = new AbortController();
        const still = window.matchMedia("(prefers-reduced-motion: reduce)");
        let timer: number | undefined;
        let visible = true;
        const watcher = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
        watcher.observe(el);

        fetch(`/drawings/${name}.svg`, { signal: abort.signal })
            .then((res) => {
                if (!res.ok) throw new Error(`${name}: ${res.status}`);
                return res.text();
            })
            .then((svg) => {
                el.innerHTML = svg;
                const lines = Array.from(el.querySelectorAll<SVGPathElement>("[data-b]")).map((path) => ({
                    path,
                    shapes: [path.getAttribute("d") ?? "", path.dataset.b ?? "", path.dataset.c ?? ""],
                }));
                let frame = 0;
                timer = window.setInterval(() => {
                    if (still.matches || document.hidden || !visible) return;
                    frame = (frame + 1) % 3;
                    lines.forEach(({ path, shapes }) => path.setAttribute("d", shapes[frame]));
                }, FRAME_MS);
            })
            .catch((error) => {
                if (!abort.signal.aborted) console.error("Drawing failed to load", error);
            });

        return () => {
            abort.abort();
            watcher.disconnect();
            window.clearInterval(timer);
        };
    }, [name]);

    return <div ref={box} className={`drawing ${className}`} />;
};

export default Drawing;
