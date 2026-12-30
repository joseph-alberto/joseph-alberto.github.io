"use client";
import { useEffect, useSyncExternalStore } from "react";
import type { Lang } from "@/src/data/content";

export type Theme = "light" | "dark";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};
const save = (key: string, value: string) => {
    try {
        localStorage.setItem(key, value);
    } catch {}
};

let chosen: Lang | undefined;

/** The visitor's own choice wins; otherwise follow the browser's language. */
const readLang = (): Lang => {
    if (chosen) return chosen;
    let saved: string | null = null;
    try {
        saved = localStorage.getItem("lang");
    } catch {}
    if (saved === "id" || saved === "en") chosen = saved;
    else chosen = /^(id|in)\b/i.test(navigator.language) ? "id" : "en";
    return chosen;
};

export const useLang = () => {
    const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const setLang = (next: Lang) => {
        if (next === lang) return;
        chosen = next;
        save("lang", next);
        notify();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        document
            .querySelectorAll("[data-t]")
            .forEach((el) => el.animate({ opacity: [0, 1] }, { duration: 380, easing: "ease-out" }));
    };

    return [lang, setLang] as const;
};

export const useTheme = () => {
    const theme = useSyncExternalStore<Theme>(
        subscribe,
        () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"),
        () => "dark",
    );
    const setTheme = (next: Theme) => {
        document.documentElement.dataset.theme = next;
        save("theme", next);
        notify();
    };
    return [theme, setTheme] as const;
};
