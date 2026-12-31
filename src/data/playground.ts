import type { Text } from "./content";
import type { Piece } from "@/src/components/playground/kit";

/** One work in the playground. To add one, write a piece in components/playground/pieces and list it here. */
export type Work = { slug: string; title: Text; kind: Text; about: Text; year: string; color: string; load: () => Promise<{ default: Piece }> };

export const words = {
    title: { en: "Playground", id: "Playground" },
    intro: { en: "Small 3D things I make for fun. Point at one for a peek, open it to play.", id: "Hal-hal 3D kecil yang kubuat buat iseng. Sorot buat ngintip, buka buat main." },
    back: { en: "All works", id: "Semua karya" },
    drag: { en: "Drag to turn it", id: "Seret buat memutar" },
    next: { en: "Up next", id: "Berikutnya" },
    nextAbout: { en: "Still on the drawing board", id: "Masih digambar" },
    noGl: { en: "This browser can’t show 3D right now.", id: "Browser ini lagi nggak bisa nampilin 3D." },
} satisfies Record<string, Text>;

export const works: Work[] = [
    {
        slug: "desk",
        title: { en: "The desk", id: "Meja kerja" },
        kind: { en: "Diorama: coffee, code, cat", id: "Diorama: kopi, kode, kucing" },
        about: { en: "Where all of this gets made: one desk, one screen, and coffee never far away.", id: "Tempat semua ini dibuat: satu meja, satu layar, dan kopi yang nggak pernah jauh." },
        year: "2026",
        color: "#8ecae6",
        load: () => import("@/src/components/playground/pieces/desk"),
    },
    {
        slug: "machine",
        title: { en: "Coffee-to-code machine", id: "Mesin kopi jadi kode" },
        kind: { en: "A silly machine on a loop", id: "Mesin iseng, muter terus" },
        about: { en: "Coffee goes in, code comes out. That is roughly how I work.", id: "Kopi masuk, kode keluar. Kira-kira begitu cara kerjaku." },
        year: "2026",
        color: "#f4b9a7",
        load: () => import("@/src/components/playground/pieces/machine"),
    },
    {
        slug: "grove",
        title: { en: "Rubber grove", id: "Kebun karet" },
        kind: { en: "Diorama: from the trees to the factory", id: "Diorama: dari kebun ke pabrik" },
        about: { en: "A memory from Taniyuk: latex drips slowly and the little truck keeps going round.", id: "Kenangan dari Taniyuk: getah menetes pelan, truk kecilnya muter terus." },
        year: "2026",
        color: "#b9e3a8",
        load: () => import("@/src/components/playground/pieces/grove"),
    },
];
