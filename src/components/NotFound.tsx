"use client";
import Drawing from "./Drawing";
import Header from "./Header";
import { useLang } from "./usePrefs";
import { text } from "@/src/data/content";

const NotFound = () => {
    const [lang, setLang] = useLang();

    return (
        <>
            <Header lang={lang} onLang={setLang} home="/" />
            <main className="w lost">
                <Drawing name="cat" />
                <h1 data-t>{text.lostTitle[lang]}</h1>
                <p data-t>{text.lostText[lang]}</p>
                {/* A full page load: GitHub Pages serves this page at any address. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a className="btn main" href="/" data-t>{text.lostBack[lang]}</a>
            </main>
        </>
    );
};

export default NotFound;
