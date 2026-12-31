"use client";
import Link from "next/link";
import { useRef } from "react";
import { useTheme, type Theme } from "./usePrefs";
import { text, type Lang } from "@/src/data/content";

/** `home` is the path to the front page when the header is shown somewhere else. `clear` lets the page show through. */
type Props = { lang: Lang; onLang: (lang: Lang) => void; home?: string; clear?: boolean; here?: "playground" };

const themeLabel: Record<Lang, Record<Theme, string>> = {
    en: { light: "Switch to dark mode", dark: "Switch to light mode" },
    id: { light: "Ganti ke mode gelap", dark: "Ganti ke mode terang" },
};

const Header = ({ lang, onLang, home = "", clear, here }: Props) => {
    const button = useRef<HTMLButtonElement>(null);
    const [theme, setTheme] = useTheme();

    const toggleTheme = () => {
        const root = document.documentElement;
        const apply = () => setTheme(theme === "light" ? "dark" : "light");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!document.startViewTransition || still || !button.current) return apply();

        // The new theme spreads out from the button.
        const { left, top, width, height } = button.current.getBoundingClientRect();
        const x = left + width / 2;
        const y = top + height / 2;
        const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        document
            .startViewTransition(apply)
            .ready.then(() =>
                root.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
                    { duration: 750, easing: "cubic-bezier(.45,0,.25,1)", pseudoElement: "::view-transition-new(root)" },
                ),
            )
            .catch(() => {});
    };

    return (
        <header className={clear ? "clear" : undefined}>
            <div className="w">
                <a href={home || "#top"}>
                    <b>Joseph Alberto</b>
                </a>
                <nav aria-label={lang === "id" ? "Utama" : "Main"}>
                    <a href={`${home}#about`} data-t>{text.about[lang]}</a>
                    <a href={`${home}#work`} data-t>{text.work[lang]}</a>
                    <a href={`${home}#contact`} data-t>{text.contact[lang]}</a>
                    <Link href="/playground" aria-current={here === "playground" ? "page" : undefined}>{text.playground[lang]}</Link>
                </nav>
                <div className="tools">
                    <div className="langs" role="group" aria-label={lang === "id" ? "Bahasa" : "Language"}>
                        <button type="button" lang="id" aria-label="Bahasa Indonesia" aria-pressed={lang === "id"} onClick={() => onLang("id")}>
                            ID
                        </button>
                        <button type="button" lang="en" aria-label="English" aria-pressed={lang === "en"} onClick={() => onLang("en")}>
                            EN
                        </button>
                    </div>
                    <button ref={button} type="button" aria-label={themeLabel[lang][theme]} onClick={toggleTheme}>
                        <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
                        </svg>
                        <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="4.2" />
                            <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
