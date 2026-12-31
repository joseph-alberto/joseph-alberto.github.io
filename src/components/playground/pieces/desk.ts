import type { Piece } from "../kit";

const CODE = [
    "const joseph = {",
    '  role: "software engineer",',
    '  fuel: "kopi",',
    "};",
    "",
    "while (ide.open) {",
    "  joseph.ngoding();",
    "  kopi.refill();",
    "}",
    "// ribet -> sederhana",
];

/** A corner of a room: the desk where the work happens, with coffee and a sleeping cat. */
const desk: Piece = (s) => {
    s.frame(8.4, 1.55);
    s.swing(0.62);
    const r = s.root;
    const wood = 0xc98d5e;
    const white = 0xf7f4ec;

    // Room
    s.box(r, [6.4, 0.4, 6.4], 0xe9d2b3, [0, -0.2, 0], undefined, 0.1);
    s.box(r, [6.4, 3.7, 0.3], 0xf4ede2, [0, 1.85, -3.05]);
    s.box(r, [0.3, 3.7, 6.1], 0xece2d3, [-3.05, 1.85, 0.15]);
    s.box(r, [6.1, 0.16, 0.06], 0xd8c7b0, [0.15, 0.08, -2.87], undefined, 0.02);
    s.box(r, [0.06, 0.16, 6.1], 0xd8c7b0, [-2.87, 0.08, 0.15], undefined, 0.02);

    // Window with the city at night
    const city = s.board(256, 192, (pen) => {
        const sky = pen.createLinearGradient(0, 0, 0, 192);
        sky.addColorStop(0, "#1d2550");
        sky.addColorStop(1, "#4a4f8f");
        pen.fillStyle = sky;
        pen.fillRect(0, 0, 256, 192);
        pen.fillStyle = "#f6dc8f";
        pen.beginPath();
        pen.arc(204, 40, 15, 0, 7);
        pen.fill();
        pen.fillStyle = "#1d2550";
        pen.beginPath();
        pen.arc(197, 35, 13, 0, 7);
        pen.fill();
        const towers = [[8, 92, 34], [46, 64, 30], [80, 104, 38], [122, 52, 28], [154, 88, 40], [198, 112, 50]];
        towers.forEach(([x, top, wide], n) => {
            pen.fillStyle = n % 2 ? "#141a38" : "#1a2146";
            pen.fillRect(x, top, wide, 192 - top);
            pen.fillStyle = "#f3b95f";
            for (let y = top + 8; y < 186; y += 12) for (let i = 0; i < wide / 10 - 1; i++) if ((x + y * 3 + i * 7) % 5 > 1) pen.fillRect(x + 5 + i * 10, y, 5, 6);
        });
    });
    s.box(r, [2.1, 1.7, 0.14], white, [1.15, 2.15, -2.88], undefined, 0.04);
    s.box(r, [1.82, 1.42, 0.04], s.glow(0xffffff, city.map), [1.15, 2.15, -2.8], undefined, 0);
    s.box(r, [0.06, 1.42, 0.06], white, [1.15, 2.15, -2.78], undefined, 0.02);
    s.box(r, [2.3, 0.1, 0.34], white, [1.15, 1.27, -2.76], undefined, 0.04);

    // Desk
    s.box(r, [3, 0.1, 1.25], wood, [0.95, 0.9, -2.2], undefined, 0.04);
    for (const [x, z] of [[-0.4, -2.7], [2.3, -2.7], [-0.4, -1.7], [2.3, -1.7]]) s.box(r, [0.1, 0.86, 0.1], white, [x, 0.43, z], undefined, 0.03);
    s.box(r, [0.9, 0.5, 1.05], 0xdfe6ea, [2.05, 0.58, -2.2], undefined, 0.05);
    for (const y of [0.7, 0.46]) s.box(r, [0.5, 0.04, 0.04], 0x9aa5ad, [2.05, y, -1.66], undefined, 0.02);

    // Monitor with code being typed
    const total = CODE.join("\n").length;
    const write = (count: number) => (pen: CanvasRenderingContext2D) => {
        pen.fillStyle = "#10262c";
        pen.fillRect(0, 0, 320, 200);
        pen.font = "600 15px ui-monospace, Menlo, monospace";
        let left = count;
        CODE.forEach((line, row) => {
            if (left <= 0) return;
            const shown = line.slice(0, left);
            left -= line.length + 1;
            pen.fillStyle = line.startsWith("//") ? "#7fa06a" : row % 3 === 0 ? "#22d3ee" : "#e9e6df";
            pen.fillText(shown, 14, 26 + row * 17.5);
            if (left <= 0) pen.fillRect(16 + pen.measureText(shown).width, 14 + row * 17.5, 8, 15);
        });
    };
    const screen = s.board(320, 200, write(total));
    s.tube(r, 0.2, 0.24, 0.04, 0x2b2f36, [0.6, 0.97, -2.5]);
    s.box(r, [0.08, 0.34, 0.08], 0x2b2f36, [0.6, 1.14, -2.52], undefined, 0.02);
    s.box(r, [1.5, 0.92, 0.08], 0x2b2f36, [0.6, 1.66, -2.5], undefined, 0.04);
    s.box(r, [1.4, 0.82, 0.02], s.glow(0xffffff, screen.map), [0.6, 1.66, -2.455], undefined, 0);
    let typed = -1;
    s.each((time) => {
        const count = Math.min(total, Math.floor((time * 16) % (total + 60)));
        if (count !== typed) screen.redraw(write((typed = count)));
    });

    // Keyboard, mouse, laptop
    s.box(r, [0.74, 0.04, 0.26], white, [0.6, 0.97, -1.95], undefined, 0.02);
    s.ball(r, 0.07, white, [1.16, 0.98, -1.93], [0.8, 0.5, 1.2]);
    s.box(r, [0.62, 0.035, 0.42], 0xcdd2d8, [1.95, 0.97, -2.2], [0, -0.35, 0], 0.015);
    const lid = s.group(r, [1.87, 0.98, -2.4], [0, -0.35, 0]);
    s.box(lid, [0.62, 0.42, 0.03], 0xcdd2d8, [0, 0.2, -0.05], [-0.3, 0, 0], 0.012);
    s.box(lid, [0.54, 0.34, 0.01], s.glow(0x22d3ee), [0, 0.2, -0.03], [-0.3, 0, 0], 0);

    // Coffee
    s.tube(r, 0.085, 0.07, 0.2, s.mat(0x8a5a38, { roughness: 0.3 }), [1.42, 1.05, -1.95]);
    s.tube(r, 0.086, 0.086, 0.03, white, [1.42, 1.15, -1.95]);
    const puffs = [0, 1, 2].map((n) => ({ n, ball: s.ball(r, 0.05, s.mat(0xffffff, { transparent: true, opacity: 0.7 })) }));
    puffs.forEach(({ ball }) => (ball.castShadow = false));
    s.each((time) =>
        puffs.forEach(({ n, ball }) => {
            const u = (time * 0.35 + n / 3) % 1;
            ball.position.set(1.42 + Math.sin(u * 7 + n) * 0.05, 1.22 + u * 0.55, -1.95);
            ball.scale.setScalar((1 - u) * (0.5 + u));
        }),
    );

    // Desk lamp
    s.tube(r, 0.14, 0.16, 0.04, 0x3d4756, [-0.2, 0.97, -2.5]);
    s.box(r, [0.04, 0.62, 0.04], 0x3d4756, [-0.2, 1.26, -2.5], [0, 0, -0.18], 0.015);
    s.tube(r, 0.06, 0.18, 0.2, 0xe0a45a, [-0.05, 1.56, -2.45], [0, 0, -0.6]);
    s.ball(r, 0.07, s.glow(0xffedb8), [-0.01, 1.5, -2.45]);

    // Chair and Joseph, seen from behind
    const chair = s.group(r, [0.6, 0, -1.2]);
    s.tube(chair, 0.34, 0.36, 0.05, 0x3d4756, [0, 0.03, 0]);
    s.tube(chair, 0.04, 0.04, 0.45, 0x3d4756, [0, 0.27, 0]);
    s.box(chair, [0.74, 0.1, 0.7], 0xd9604f, [0, 0.52, 0], undefined, 0.05);
    s.box(chair, [0.7, 0.72, 0.1], 0xd9604f, [0, 1.02, 0.36], [0.08, 0, 0], 0.05);
    const me = s.group(chair, [0, 0.57, -0.05]);
    s.box(me, [0.5, 0.62, 0.3], 0x24606b, [0, 0.36, 0.05], undefined, 0.13);
    const head = s.group(me, [0, 0.88, 0]);
    s.ball(head, 0.22, 0xe9c1a0);
    s.ball(head, 0.235, 0x3a363b, [0, 0.05, 0.04], [1, 0.86, 1]);
    for (const x of [-0.09, 0.09]) s.ring(head, 0.06, 0.012, 0x2b2f36, [x, 0, -0.21]);
    const arms = [-1, 1].map((side) => {
        const arm = s.group(me, [side * 0.3, 0.52, 0]);
        s.box(arm, [0.13, 0.13, 0.6], 0x24606b, [0, -0.05, -0.28], [-0.16, 0, 0], 0.06);
        s.ball(arm, 0.075, 0xe9c1a0, [0, -0.1, -0.6]);
        return arm;
    });
    for (const x of [-0.13, 0.13]) {
        s.box(me, [0.17, 0.15, 0.52], 0x30343b, [x, 0.08, -0.25], undefined, 0.06);
        s.box(me, [0.15, 0.46, 0.15], 0x30343b, [x, -0.15, -0.48], undefined, 0.06);
        s.box(me, [0.17, 0.1, 0.3], white, [x, -0.42, -0.54], undefined, 0.04);
    }
    s.each((time) => {
        arms.forEach((arm, n) => (arm.position.y = 0.52 + Math.max(0, Math.sin(time * 13 + n * 2.1)) * 0.018));
        head.rotation.y = Math.sin(time * 0.4) * 0.25;
        head.rotation.x = Math.sin(time * 0.27) * 0.05;
    });

    // Rug and the cat
    s.tube(r, 1.45, 1.45, 0.03, 0xf2a7b5, [-0.9, 0.015, 1.1], undefined, 48);
    s.tube(r, 1.1, 1.1, 0.035, 0xf7c9d2, [-0.9, 0.02, 1.1], undefined, 48);
    const cat = s.group(r, [-0.95, 0.04, 1.1], [0, 0.6, 0]);
    const belly = s.ball(cat, 0.3, 0xe39a52, [0, 0.19, 0], [1.3, 0.68, 0.95]);
    s.ball(cat, 0.18, 0xe39a52, [0.36, 0.17, 0.12]);
    for (const z of [0.03, 0.21]) s.tube(cat, 0, 0.06, 0.12, 0xe39a52, [0.37, 0.35, z], undefined, 4);
    const tail = s.group(cat, [-0.2, 0.06, 0.12]);
    s.ring(tail, 0.24, 0.045, 0xe39a52, [0, 0, 0], [Math.PI / 2, 0, 2.6], Math.PI * 1.05);
    s.each((time) => {
        belly.scale.y = 1 + Math.sin(time * 1.5) * 0.05;
        tail.rotation.y = Math.sin(time * 0.9) * 0.12;
    });

    // Plant
    const plant = s.group(r, [-2.25, 0, -2.25]);
    s.tube(plant, 0.3, 0.22, 0.46, 0xd9604f, [0, 0.23, 0]);
    const leaves = [0, 1, 2, 3, 4, 5, 6].map((n) => {
        const stem = s.group(plant, [0, 0.45, 0], [0, n * 0.9, 0]);
        const leaf = s.group(stem, undefined, [0, 0, 0.25 + (n % 3) * 0.22]);
        s.ball(leaf, 0.26, n % 2 ? 0x5aa469 : 0x6fbf73, [0, 0.55 + (n % 3) * 0.12, 0], [0.5, 1.25, 0.16]);
        return leaf;
    });
    s.each((time) => leaves.forEach((leaf, n) => (leaf.rotation.x = Math.sin(time * 0.8 + n) * 0.05)));

    // Shelf: books and a small rocket
    s.box(r, [0.3, 0.07, 2], wood, [-2.76, 2.2, 0.7], undefined, 0.02);
    const books = [0xd9604f, 0x22d3ee, 0xf2c84b, 0x24606b, 0xee8fb0, 0x7fa06a];
    books.forEach((color, n) => s.box(r, [0.22, 0.34 + (n % 3) * 0.06, 0.09], color, [-2.76, 2.41 + (n % 3) * 0.03, 0.02 + n * 0.11], [n === 5 ? 0.22 : 0, 0, 0], 0.015));
    const rocket = s.group(r, [-2.76, 2.24, 1.35]);
    s.tube(rocket, 0.09, 0.1, 0.3, white, [0, 0.2, 0]);
    s.tube(rocket, 0, 0.09, 0.16, 0xd9604f, [0, 0.43, 0]);
    for (const a of [0, 2.1, 4.2]) s.box(rocket, [0.03, 0.13, 0.1], 0xd9604f, [Math.sin(a) * 0.1, 0.1, Math.cos(a) * 0.1], [0, a, 0], 0.01);
    const sign = s.board(128, 128, (pen) => {
        pen.fillStyle = "#17191b";
        pen.fillRect(0, 0, 128, 128);
        pen.fillStyle = "#22d3ee";
        pen.font = "700 46px ui-monospace, Menlo, monospace";
        pen.textAlign = "center";
        pen.fillText("</>", 64, 80);
    });
    s.box(r, [0.06, 0.9, 0.9], white, [-2.88, 1.25, 0.7], undefined, 0.02);
    s.box(r, [0.02, 0.76, 0.76], s.glow(0xffffff, sign.map), [-2.845, 1.25, 0.7], undefined, 0);

    // The moving box from the day of leaving home
    s.box(r, [0.85, 0.62, 0.85], 0xcfa97a, [-2.2, 0.31, 2.35], [0, 0.2, 0], 0.03);
    s.box(r, [0.87, 0.02, 0.16], 0xe6cfa5, [-2.2, 0.63, 2.35], [0, 0.2, 0], 0.005);
};

export default desk;
