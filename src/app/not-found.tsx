import type { Metadata } from "next";
import NotFound from "@/src/components/NotFound";

export const metadata: Metadata = { title: "Page not found | Joseph Alberto" };

export default function NotFoundPage() {
    return <NotFound />;
}
