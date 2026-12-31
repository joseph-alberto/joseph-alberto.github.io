"use client";
import { useEffect, useRef } from "react";
import type { JourneyApi } from "./journey/scene";

/** Where on the screen a line is sharpest: the middle, or lower on narrow screens where the drawing sits on top. */
export const focusLine = () => (window.innerWidth / window.innerHeight > 1.05 ? 0.5 : 0.68);

/** The misty scene behind the front page. It follows the elements marked `data-stop`, in order. */
const Journey = () => {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const el = canvas.current;
        if (!el) return;
        let api: JourneyApi | undefined;
        let gone = false;
        let stops: number[] = [];

        const update = () => {
            if (!api || !stops.length) return;
            const y = window.scrollY + window.innerHeight * focusLine();
            const last = stops.length - 1;
            let at = last;
            for (let i = 0; i < last; i++) {
                if (y < stops[i + 1]) {
                    at = i + Math.max(0, (y - stops[i]) / (stops[i + 1] - stops[i]));
                    break;
                }
            }
            api.setProgress(at, (y - stops[last]) / window.innerHeight - 0.35);
        };
        const measure = () => {
            stops = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]")).map((stop) => {
                const box = stop.getBoundingClientRect();
                return box.top + window.scrollY + box.height / 2;
            });
            update();
        };

        import("./journey/scene")
            .then(({ createJourney }) => {
                if (gone) return;
                api = createJourney(el);
                el.dataset.on = "";
                measure();
            })
            .catch((error) => console.error("The scene could not start", error));

        const sizes = new ResizeObserver(measure);
        sizes.observe(document.body);
        window.addEventListener("scroll", update, { passive: true });
        return () => {
            gone = true;
            sizes.disconnect();
            window.removeEventListener("scroll", update);
            api?.dispose();
        };
    }, []);

    return <canvas ref={canvas} className="mist" aria-hidden="true" />;
};

export default Journey;
