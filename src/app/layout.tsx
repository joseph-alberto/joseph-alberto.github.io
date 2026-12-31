import { Archivo, Newsreader } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const title = "Joseph Alberto, software engineer";
const description = "Joseph Alberto is a software engineer who likes making complicated things feel simple.";

export const metadata: Metadata = {
    metadataBase: new URL("https://joseph-alberto.github.io"),
    title,
    description,
    openGraph: { type: "website", siteName: "Joseph Alberto", title, description, url: "/" },
    twitter: { card: "summary_large_image" },
};

// Runs before the first paint so a saved light theme doesn't flash dark.
const setTheme = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" data-theme="dark" className={`${archivo.variable} ${newsreader.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: setTheme }} />
            </head>
            <body>{children}</body>
        </html>
    );
}
