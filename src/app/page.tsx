"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Drawing from "@/src/components/Drawing";
import Header from "@/src/components/Header";
import { jobs, projects, story, text, type Lang } from "@/src/data/content";

const newTab = { target: "_blank", rel: "noopener noreferrer" };

const WorkList = ({ items, lang }: { items: typeof jobs; lang: Lang }) => (
    <ul className="jobs">
        {items.map((item) => (
            <li key={item.name}>
                <b>{item.url ? <a href={item.url} {...newTab}>{item.name}</a> : item.name}</b>
                <span data-t>{item.years[lang]}</span>
                <span className="d" data-t>{item.about[lang]}</span>
            </li>
        ))}
    </ul>
);

export default function Home() {
    const [lang, setLang] = useState<Lang>("en");

    useEffect(() => {
        try {
            if (localStorage.getItem("lang") === "id") setLang("id");
        } catch {}
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const changeLang = (next: Lang) => {
        if (next === lang) return;
        flushSync(() => setLang(next));
        try {
            localStorage.setItem("lang", next);
        } catch {}
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        document
            .querySelectorAll("[data-t]")
            .forEach((el) => el.animate({ opacity: [0, 1] }, { duration: 380, easing: "ease-out" }));
    };

    return (
        <>
            <Header lang={lang} onLang={changeLang} />
            <main id="top">
                <div className="hero w">
                    <div>
                        <h1>Joseph Alberto</h1>
                        <p className="role" data-t>{text.role[lang]}</p>
                    </div>
                    <div>
                        <p className="say" data-t>{text.hello[lang]}</p>
                        <p className="more" data-t>{text.intro[lang]}</p>
                        <p className="more" data-t>{text.stay[lang]}</p>
                    </div>
                </div>
                <div className="pano">
                    <Drawing name="river" />
                </div>

                <section id="about">
                    <div className="w two">
                        <div>
                            <h2 data-t>{text.aboutTitle[lang]}</h2>
                            <div className="pic">
                                <Drawing name="apartment" />
                                <Drawing name="frame" />
                            </div>
                        </div>
                        <div>
                            {story.map((paragraph) => (
                                <p key={paragraph.en} data-t>{paragraph[lang]}</p>
                            ))}
                            <p className="stack" data-t>{text.stack[lang]}</p>
                        </div>
                    </div>
                </section>

                <section id="work">
                    <div className="w two">
                        <div>
                            <h2 data-t>{text.workTitle[lang]}</h2>
                            <Drawing name="notebook" className="notes-box" />
                        </div>
                        <div>
                            <WorkList items={jobs} lang={lang} />
                            <h3 data-t>{text.projectsTitle[lang]}</h3>
                            <WorkList items={projects} lang={lang} />
                        </div>
                    </div>
                </section>

                <section id="contact">
                    <div className="w two">
                        <h2 data-t>{text.contactTitle[lang]}</h2>
                        <div>
                            <p data-t>{text.contactText[lang]}</p>
                            <div className="btns">
                                <a className="btn main" href="https://linkedin.com/in/joseph-alberto" {...newTab} data-t>
                                    {text.linkedin[lang]}
                                </a>
                                <a className="btn" href="https://github.com/joseph-alberto" {...newTab}>GitHub</a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="w">© 2026 Joseph Alberto</footer>
        </>
    );
}
