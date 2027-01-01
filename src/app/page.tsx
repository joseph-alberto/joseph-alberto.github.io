"use client";
import Header from "@/src/components/Header";
import HeroEditor from "@/src/components/HeroEditor";
import Journey from "@/src/components/Journey";
import { useFocusLines } from "@/src/components/useFocusLines";
import { useLang } from "@/src/components/usePrefs";
import { jobs, projects, text, verses, type Lang } from "@/src/data/content";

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
    const [lang, setLang] = useLang();
    useFocusLines();

    return (
        <>
            <Journey />
            <Header lang={lang} onLang={setLang} clear />
            <main id="top" className="xp">
                <section className="xp-hero w" data-stop>
                    <div className="col">
                        <h1 data-ln="up">Joseph Alberto</h1>
                        <p className="role" data-ln="up" data-t>{text.role[lang]}</p>
                        <p className="say" data-ln="up" data-t>{text.hello[lang]}</p>
                    </div>
                    <HeroEditor lang={lang} />
                    <p className="hint" data-ln="up">
                        <span className="ring" aria-hidden="true" />
                        <span data-t>{text.scroll[lang]}</span>
                    </p>
                </section>

                <section id="about" className="xp-story w" aria-label={text.aboutTitle[lang]}>
                    {verses.map((verse, index) => (
                        // The second to fifth verses each have a drawing waiting in the mist.
                        <div className="stanza" key={index} {...(index > 0 && index < 5 ? { "data-stop": "" } : {})}>
                            {verse[lang].map((line, row) => (
                                <p className="ln" key={row} data-ln data-t>{line}</p>
                            ))}
                        </div>
                    ))}
                </section>

                <section id="work" className="xp-list w">
                    <div className="col">
                        <h2 data-t>{text.workTitle[lang]}</h2>
                        <WorkList items={jobs} lang={lang} />
                        <h3 data-t>{text.projectsTitle[lang]}</h3>
                        <WorkList items={projects} lang={lang} />
                        <p className="stack" data-t>{text.stack[lang]}</p>
                    </div>
                </section>

                <section id="contact" className="xp-list w">
                    <div className="col">
                        <h2 data-t>{text.contactTitle[lang]}</h2>
                        <p data-t>{text.contactText[lang]}</p>
                        <div className="btns">
                            <a className="btn main" href="https://linkedin.com/in/joseph-alberto" {...newTab} data-t>
                                {text.linkedin[lang]}
                            </a>
                            <a className="btn" href="https://github.com/joseph-alberto" {...newTab}>GitHub</a>
                        </div>
                    </div>
                </section>

                <div className="xp-end w">
                    <p className="big">Joseph Alberto</p>
                    <a href="#top" data-t>{text.again[lang]}</a>
                </div>
            </main>
            <footer className="w">© 2026 Joseph Alberto</footer>
        </>
    );
}
