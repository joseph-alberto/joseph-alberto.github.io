import type { Metadata } from "next";

const title = "Playground, Joseph Alberto";
const description = "Small 3D things Joseph Alberto makes for fun: dioramas you can turn around and machines that never stop.";

export const metadata: Metadata = { title, description, openGraph: { title, description, url: "/playground/" } };

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
    return children;
}
