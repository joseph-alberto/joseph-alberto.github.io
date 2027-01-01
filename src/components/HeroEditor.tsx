"use client";
import { useEffect, useState } from "react";
import { jobs, type Lang } from "@/src/data/content";

type Token = [style: string, text: string];

const code: Record<Lang, Token[]> = {
    en: [["c", "// story.ts\n"], ["k", "const"], ["", " joseph = {\n  role: "], ["s", '"software engineer"'], ["", ",\n  fuel: "], ["s", '"coffee"'], ["", ",\n  likes: "], ["s", '"making complicated things simple"'], ["", ",\n};"]],
    id: [["c", "// cerita.ts\n"], ["k", "const"], ["", " joseph = {\n  role: "], ["s", '"software engineer"'], ["", ",\n  bahanBakar: "], ["s", '"kopi"'], ["", ",\n  suka: "], ["s", '"bikin yang ribet jadi sederhana"'], ["", ",\n};"]],
};
const hashes = ["a1f9", "9c2e", "5d70", "3e8b", "1b3a"];
const TYPE_MS = 26;
const LINE_MS = 320;

/** The editor window on the front page: it types a few lines about Joseph, then lists where he has worked. */
const HeroEditor = ({ lang }: { lang: Lang }) => {
    const tokens = code[lang];
    const total = tokens.reduce((sum, [, text]) => sum + text.length, 0);
    const [typed, setTyped] = useState(0);
    const [lines, setLines] = useState(0);

    useEffect(() => {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const done = typed >= total && lines > jobs.length;
        if (done) return;
        const timer = window.setTimeout(
            () => {
                if (still) {
                    setTyped(total);
                    setLines(jobs.length + 1);
                } else if (typed < total) setTyped(typed + 1);
                else setLines(lines + 1);
            },
            still ? 0 : typed < total ? TYPE_MS : LINE_MS,
        );
        return () => window.clearTimeout(timer);
    }, [typed, lines, total]);

    const starts = tokens.map((_, index) => tokens.slice(0, index).reduce((sum, [, text]) => sum + text.length, 0));
    const coding = typed < total;

    return (
        <div className="hed" data-ln="up" aria-hidden="true">
            <div className="hed-bar">
                <i />
                <i />
                <i />
                <span>joseph-alberto — {lang === "id" ? "cerita.ts" : "story.ts"}</span>
            </div>
            <pre>
                {tokens.map(([style, text], index) => {
                    return (
                        <span key={index} className={style || undefined}>
                            {text.slice(0, Math.max(0, typed - starts[index]))}
                        </span>
                    );
                })}
                {coding && <span className="hed-cur" />}
            </pre>
            <pre className="hed-term">
                {lines > 0 && <span className="s">$ git log --oneline{"\n"}</span>}
                {jobs.slice(0, Math.max(0, lines - 1)).map((job, index) => (
                    <span key={job.name}>
                        <span className="h">{hashes[index]}</span> <span className="y">{job.years.en.slice(0, 4)}</span> {job.name}
                        {"\n"}
                    </span>
                ))}
                {!coding && <span className="hed-cur" />}
            </pre>
        </div>
    );
};

export default HeroEditor;
