"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Header from "./Header";
import { useLang } from "./usePrefs";
import type { Table } from "./playground/kit";
import { words, works, type Work } from "@/src/data/playground";

/** Puts a table on a canvas and shows one work on it at a time. */
const useTable = (work: Work | undefined, drag: boolean) => {
    const canvas = useRef<HTMLCanvasElement>(null);
    const table = useRef<Table | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const el = canvas.current;
        if (!el) return;
        let gone = false;
        const ready = Promise.all([import("./playground/kit"), work?.load()]);
        ready
            .then(([kit, piece]) => {
                if (gone) return;
                table.current ??= kit.createTable(el, { drag, room: drag ? 1 : 1.2 });
                table.current.show(piece?.default ?? null);
            })
            .catch((error) => {
                console.error("The piece could not start", error);
                if (!gone) setFailed(true);
            });
        return () => {
            gone = true;
        };
    }, [work, drag]);

    useEffect(
        () => () => {
            table.current?.dispose();
            table.current = null;
        },
        [],
    );

    return { canvas, failed };
};

const subscribeHash = (listener: () => void) => {
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
};

const Viewer = ({ work, onClose }: { work: Work; onClose: () => void }) => {
    const [lang] = useLang();
    const { canvas, failed } = useTable(work, true);
    const close = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        close.current?.focus();
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        document.documentElement.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.documentElement.style.overflow = "";
        };
    }, [onClose]);

    return (
        <div className="pg-view" role="dialog" aria-modal="true" aria-label={work.title[lang]} style={{ background: work.color }}>
            <canvas ref={canvas} />
            <button ref={close} type="button" className="pg-back" onClick={onClose}>
                <span aria-hidden="true">←</span> {words.back[lang]}
            </button>
            <div className="pg-note">
                <h2>{work.title[lang]}</h2>
                <p>{failed ? words.noGl[lang] : work.about[lang]}</p>
                <p className="small">
                    {work.year} · {words.drag[lang]}
                </p>
            </div>
        </div>
    );
};

const Playground = () => {
    const [lang, setLang] = useLang();
    const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
    const open = works.find((work) => work.slug === hash);
    const [peek, setPeek] = useState<string | null>(null);
    const peeked = open ? undefined : works.find((work) => work.slug === peek);
    const { canvas } = useTable(peeked, false);
    const grid = useRef<HTMLUListElement>(null);

    // Without a mouse, the tile in the middle of the screen is the one that shows.
    useEffect(() => {
        if (window.matchMedia("(hover: hover)").matches) return;
        let raf = 0;
        const pick = () => {
            raf = 0;
            const middle = window.innerHeight / 2;
            let best: string | null = null;
            let near = Infinity;
            grid.current?.querySelectorAll<HTMLElement>("[data-slug]").forEach((tile) => {
                const box = tile.getBoundingClientRect();
                const away = Math.abs(box.top + box.height / 2 - middle);
                if (away < near) [near, best] = [away, tile.dataset.slug ?? null];
            });
            setPeek(best);
        };
        const ask = () => {
            if (!raf) raf = requestAnimationFrame(pick);
        };
        ask();
        window.addEventListener("scroll", ask, { passive: true });
        return () => {
            window.removeEventListener("scroll", ask);
            cancelAnimationFrame(raf);
        };
    }, []);

    const close = () => {
        history.pushState(null, "", window.location.pathname);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
    };

    return (
        <>
            <Header lang={lang} onLang={setLang} home="/" here="playground" />
            <main className="pg">
                <div className="pg-intro w">
                    <h1>{words.title[lang]}</h1>
                    <p data-t>{words.intro[lang]}</p>
                </div>
                <ul className="pg-grid" ref={grid} onPointerLeave={(event) => event.pointerType === "mouse" && setPeek(null)}>
                    {works.map((work) => (
                        <li key={work.slug} style={{ "--tile": work.color } as React.CSSProperties}>
                            <a
                                href={`#${work.slug}`}
                                data-slug={work.slug}
                                data-on={peek === work.slug ? "" : undefined}
                                onPointerEnter={(event) => event.pointerType === "mouse" && setPeek(work.slug)}
                                onFocus={() => setPeek(work.slug)}
                            >
                                <span className="t" data-t>{work.title[lang]}</span>
                                <span className="k" data-t>{work.kind[lang]}</span>
                                <span className="y">{work.year}</span>
                            </a>
                        </li>
                    ))}
                    <li className="soon" onPointerEnter={() => setPeek(null)}>
                        <div>
                            <span className="t" data-t>{words.next[lang]}</span>
                            <span className="k" data-t>{words.nextAbout[lang]}</span>
                            <span className="y">…</span>
                        </div>
                    </li>
                </ul>
                <canvas ref={canvas} className="pg-peek" data-on={peeked ? "" : undefined} aria-hidden="true" />
            </main>
            <footer className="w">© 2026 Joseph Alberto</footer>
            {open && <Viewer key={open.slug} work={open} onClose={close} />}
        </>
    );
};

export default Playground;
