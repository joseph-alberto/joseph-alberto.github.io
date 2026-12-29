import { Archivo } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
    title: "Joseph Alberto, software engineer",
    description: "Joseph Alberto is a software engineer from Palembang, now in Tangerang, Indonesia.",
};

// Runs before the first paint so a saved light theme doesn't flash dark.
const setTheme = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" data-theme="dark" className={archivo.variable} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: setTheme }} />
            </head>
            <body>{children}</body>
        </html>
    );
}
