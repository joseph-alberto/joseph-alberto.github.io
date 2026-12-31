export type Lang = "en" | "id";
export type Text = Record<Lang, string>;

type Entry = { name: string; url?: string; years: Text; about: Text };

const same = (value: string): Text => ({ en: value, id: value });

export const text = {
    about: { en: "About", id: "Tentang" },
    work: { en: "Work", id: "Pengalaman" },
    contact: { en: "Contact", id: "Kontak" },
    role: { en: "Software engineer", id: "Software engineer" },
    hello: { en: "Hi, I’m Joseph. I turn ideas into code, usually with a glass of coffee nearby.", id: "Hai, aku Joseph. Kerjaanku mengubah ide jadi kode, biasanya sambil ngopi." },
    intro: { en: "I like taking something complicated and making it feel simple. If people can use it without having to think twice, I’ve done my job.", id: "Aku suka bikin hal yang ribet jadi sederhana. Kalau orang bisa langsung pakai tanpa bingung, berarti kerjaanku beres." },
    stay: { en: "Stay a while, and get to know me.", id: "Santai aja, lihat-lihat dulu." },
    aboutTitle: { en: "About me", id: "Tentang aku" },
    workTitle: { en: "Where I’ve worked", id: "Pernah kerja di mana aja" },
    projectsTitle: { en: "Other projects", id: "Proyek lain" },
    contactTitle: { en: "Say hello", id: "Ngobrol, yuk" },
    contactText: { en: "The easiest way to reach me is LinkedIn.", id: "Paling gampang hubungi aku lewat LinkedIn." },
    linkedin: { en: "Message me on LinkedIn", id: "Chat di LinkedIn" },
    lostTitle: { en: "This page isn’t here", id: "Halamannya nggak ada" },
    lostText: {
        en: "Maybe the link is wrong, maybe the cat slept on the wrong key. Either way, let’s head back.",
        id: "Mungkin link-nya salah, mungkin juga keyboard-nya ketiduran kucing. Balik aja, yuk.",
    },
    lostBack: { en: "Back to the front page", id: "Balik ke halaman depan" },
    playground: same("Playground"),
    scroll: { en: "Scroll to explore", id: "Scroll pelan-pelan" },
    again: { en: "Back to the start", id: "Balik ke awal" },
    stack: { en: "I mostly work with TypeScript, React, Next.js, Golang, Node.js and Laravel.", id: "Biasanya ngoding pakai TypeScript, React, Next.js, Golang, Node.js, dan Laravel." },
};

export const story: Text[] = [
    { en: "I’m a programmer. It all started with simple projects in college: plain to look at, messy inside, but I was so happy when they finally ran.", id: "Aku programmer. Semuanya mulai dari project sederhana waktu kuliah. Tampilannya seadanya, kodenya berantakan, tapi senangnya bukan main waktu akhirnya jalan." },
    { en: "After a while, people started trusting me with their apps, and it turned into a career. My first company taught me that writing code is only half the job. The rest is talking to people, understanding their problem and working as a team.", id: "Lama-lama ada yang percaya minta dibuatkan aplikasi, sampai akhirnya jadi karier. Di perusahaan pertama aku belajar kalau ngoding itu baru separuh kerjaan. Sisanya ngobrol sama orang, paham masalahnya, dan kerja bareng tim." },
    { en: "Then I decided to leave home. New city, new team, and problems much bigger than anything I built in college. I was nervous at first, then it started to feel like home.", id: "Lalu aku memutuskan merantau. Kota baru, tim baru, dan masalah yang jauh lebih besar dari project kuliah dulu. Awalnya deg-degan, lama-lama malah betah." },
    { en: "These days I work on whole applications, from the screens people tap to the systems behind them. I’m still after the same thing as before: that moment when something complicated finally works and people use it.", id: "Sekarang aku ngerjain aplikasi dari tampilan sampai sistem di belakangnya. Yang aku cari masih sama seperti dulu, yaitu momen waktu sesuatu yang ribet akhirnya jalan dan dipakai orang." },
    { en: "The view from the window has changed, but the coffee and the code haven’t.", id: "Pemandangan dari jendela sudah beda, tapi kopi sama ngodingnya tetap." },
];

/** The same story, cut into short lines for the front page. One list per stop of the journey. */
export const verses: Record<Lang, string[]>[] = [
    {
        en: ["I like taking something complicated", "and making it feel simple.", "If people can use it", "without having to think twice,", "I’ve done my job."],
        id: ["Aku suka bikin hal yang ribet", "jadi sederhana.", "Kalau orang bisa langsung pakai", "tanpa bingung,", "berarti kerjaanku beres."],
    },
    {
        en: ["I’m a programmer.", "It all started with simple projects in college:", "plain to look at, messy inside,", "but I was so happy", "when they finally ran."],
        id: ["Aku programmer.", "Semuanya mulai dari project sederhana waktu kuliah.", "Tampilannya seadanya, kodenya berantakan,", "tapi senangnya bukan main", "waktu akhirnya jalan."],
    },
    {
        en: ["After a while, people started trusting me", "with their apps, and it turned into a career.", "My first company taught me", "that writing code is only half the job.", "The rest is talking to people,", "understanding their problem", "and working as a team."],
        id: ["Lama-lama ada yang percaya", "minta dibuatkan aplikasi,", "sampai akhirnya jadi karier.", "Di perusahaan pertama aku belajar", "kalau ngoding itu baru separuh kerjaan.", "Sisanya ngobrol sama orang, paham masalahnya,", "dan kerja bareng tim."],
    },
    {
        en: ["Then I decided to leave home.", "New city, new team,", "and problems much bigger", "than anything I built in college.", "I was nervous at first,", "then it started to feel like home."],
        id: ["Lalu aku memutuskan merantau.", "Kota baru, tim baru,", "dan masalah yang jauh lebih besar", "dari project kuliah dulu.", "Awalnya deg-degan,", "lama-lama malah betah."],
    },
    {
        en: ["These days I work on whole applications,", "from the screens people tap", "to the systems behind them.", "I’m still after the same thing as before:", "that moment when something complicated", "finally works and people use it."],
        id: ["Sekarang aku ngerjain aplikasi", "dari tampilan sampai sistem di belakangnya.", "Yang aku cari masih sama seperti dulu,", "yaitu momen waktu sesuatu yang ribet", "akhirnya jalan dan dipakai orang."],
    },
    {
        en: ["The view from the window has changed,", "but the coffee and the code haven’t."],
        id: ["Pemandangan dari jendela sudah beda,", "tapi kopi sama ngodingnya tetap."],
    },
];

export const jobs: Entry[] = [
    {
        name: "Digital Rox",
        url: "https://golrox.com/",
        years: { en: "2026–now", id: "2026–sekarang" },
        about: { en: "Senior Software Developer, building the Golrox marketplace", id: "Senior Software Developer, ngerjain marketplace Golrox" },
    },
    {
        name: "Balangga Prakoso Teknologi",
        years: same("2023–2025"),
        about: { en: "Software Engineer, on web interfaces and payment services", id: "Software Engineer, pegang tampilan web dan layanan pembayaran" },
    },
    {
        name: "Taniyuk",
        url: "https://taniyuk.com/",
        years: same("2021–2023"),
        about: { en: "Tech Lead, connecting rubber farmers directly with industry", id: "Tech Lead, bantu petani karet jual langsung ke industri" },
    },
    {
        name: "UPDL PLN Palembang",
        years: same("2021"),
        about: { en: "Internship, building an e-learning platform", id: "Magang, bikin platform e-learning" },
    },
    {
        name: "Smart Integrated System",
        years: same("2020–2021"),
        about: { en: "Part-time, making web apps for all kinds of clients", id: "Paruh waktu, bikin aplikasi web buat macam-macam klien" },
    },
];

export const projects: Entry[] = [
    {
        name: "Accountly",
        url: "https://accountly.id/",
        years: same("2026"),
        about: { en: "A place to split premium subscriptions with other people", id: "Tempat patungan langganan premium bareng orang lain" },
    },
    {
        name: "GitHub Repository Explorer",
        url: "https://github.com/joseph-alberto/github-repositories-explorer",
        years: same("2022"),
        about: { en: "A small personal project for browsing GitHub users", id: "Proyek kecil buat cari-cari pengguna GitHub" },
    },
    {
        name: "SMOL",
        years: same("2021"),
        about: { en: "Online internship system for Universitas Multi Data Palembang", id: "Sistem magang online buat Universitas Multi Data Palembang" },
    },
];
