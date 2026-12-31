import type { Piece } from "../kit";

/** A silly machine: coffee goes in on one side, code comes out on the other. */
const machine: Piece = (s) => {
    s.frame(8.2, 1.35);
    const r = s.root;
    const white = 0xf7f4ec;
    const dark = 0x3d4756;
    const BELT = 0.95;

    s.box(r, [7.4, 0.3, 3.8], 0xf3e7d6, [0, -0.15, 0], undefined, 0.12);

    // The brewer
    s.box(r, [2.2, 2.3, 1.7], white, [-1.6, 1.15, -0.6], undefined, 0.2);
    s.tube(r, 0.8, 0.3, 0.75, s.mat(0xb07a4f, { roughness: 0.35 }), [-1.6, 2.68, -0.6]);
    s.ring(r, 0.8, 0.045, dark, [-1.6, 3.06, -0.6], [Math.PI / 2, 0, 0]);
    const beans = Array.from({ length: 12 }, () => s.ball(r, 0.09, 0x5a3a22, undefined, [1, 0.7, 0.8]));
    s.each((time) =>
        beans.forEach((bean, n) => {
            const a = n * 2.4 + Math.sin(time * 0.6 + n) * 0.3;
            const far = 0.18 + (n % 4) * 0.14;
            bean.position.set(-1.6 + Math.cos(a) * far, 3.02 + Math.abs(Math.sin(time * 5 + n * 1.7)) * 0.07, -0.6 + Math.sin(a) * far);
        }),
    );
    // Gauge and buttons
    s.tube(r, 0.4, 0.4, 0.08, 0x24606b, [-2.15, 1.75, 0.26], [Math.PI / 2, 0, 0]);
    s.tube(r, 0.33, 0.33, 0.09, white, [-2.15, 1.75, 0.27], [Math.PI / 2, 0, 0]);
    const needle = s.group(r, [-2.15, 1.75, 0.33]);
    s.box(needle, [0.035, 0.28, 0.02], 0xd9604f, [0, 0.12, 0], undefined, 0.008);
    s.ball(r, 0.04, dark, [-2.15, 1.75, 0.33]);
    const lights = [0xd9604f, 0xf2c84b, 0x22d3ee].map((color, n) => s.ball(r, 0.085, s.glow(color), [-1.45 + n * 0.3, 1.2, 0.27]));
    s.box(r, [1.4, 0.06, 0.02], 0xd8cbb8, [-1.6, 0.8, 0.26], undefined, 0.01);
    // Spout over the belt
    s.box(r, [0.34, 0.26, 1.0], dark, [-1.6, 1.62, 0.6], undefined, 0.08);
    s.tube(r, 0.07, 0.05, 0.22, dark, [-1.6, 1.4, BELT]);
    const pour = s.tube(r, 0.022, 0.022, 0.62, 0x8a5a38, [-1.6, 0.99, BELT]);
    pour.castShadow = false;

    // A pipe to the compiler, and the compiler itself
    s.tube(r, 0.11, 0.11, 2.2, 0xe0a45a, [0.05, 2.0, -0.6], [0, 0, Math.PI / 2]);
    s.tube(r, 0.11, 0.11, 0.5, 0xe0a45a, [1.15, 1.85, -0.6]);
    s.ball(r, 0.14, 0xe0a45a, [1.15, 2.0, -0.6]);
    s.box(r, [1.6, 1.4, 2.2], 0x24606b, [1.6, 1.0, 0.2], undefined, 0.16);
    const sign = s.board(256, 160, (pen) => {
        pen.fillStyle = "#10262c";
        pen.fillRect(0, 0, 256, 160);
        pen.fillStyle = "#22d3ee";
        pen.font = "700 78px ui-monospace, Menlo, monospace";
        pen.textAlign = "center";
        pen.fillText("</>", 128, 106);
    });
    for (const x of [0.79, 2.41]) s.box(r, [0.04, 0.56, 0.62], 0x10262c, [x, 0.78, BELT], undefined, 0.015);
    s.box(r, [1.1, 0.68, 0.03], s.glow(0xffffff, sign.map), [1.6, 1.25, 1.31], undefined, 0);
    s.tube(r, 0.03, 0.03, 0.5, dark, [2.1, 1.95, -0.5]);
    const beacon = s.ball(r, 0.09, s.glow(0xd9604f), [2.1, 2.24, -0.5]);
    s.tube(r, 0.16, 0.2, 0.4, dark, [1.2, 1.9, 0.6]);
    const smoke = [0, 1, 2].map((n) => ({ n, puff: s.ball(r, 0.16, s.mat(0xffffff, { transparent: true, opacity: 0.8 })) }));
    smoke.forEach(({ puff }) => (puff.castShadow = false));

    // Belt
    s.box(r, [6.8, 0.16, 0.74], dark, [0, 0.42, BELT], undefined, 0.07);
    for (const x of [-3, -1, 1, 3]) s.box(r, [0.12, 0.36, 0.6], 0x8f99a3, [x, 0.18, BELT], undefined, 0.03);
    const marks = Array.from({ length: 9 }, () => s.box(r, [0.05, 0.02, 0.6], 0x5b6675, undefined, undefined, 0.005));

    // Cups go in, blocks of code come out
    const colors = [0x22d3ee, 0xee8fb0, 0xf2c84b];
    const COUNT = 6;
    const items = Array.from({ length: COUNT }, (_, n) => {
        const item = s.group(r);
        const cup = s.group(item);
        s.tube(cup, 0.18, 0.13, 0.3, white, [0, 0.15, 0]);
        s.ring(cup, 0.09, 0.026, white, [0.2, 0.16, 0], undefined);
        const coffee = s.tube(cup, 0.155, 0.155, 0.02, 0x8a5a38, [0, 0.1, 0]);
        const code = s.box(item, [0.42, 0.42, 0.42], s.mat(colors[n % 3], { roughness: 0.4 }), [0, 0.21, 0], undefined, 0.09);
        return { item, cup, coffee, code };
    });
    const ramp = (a: number, b: number, x: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));

    s.each((time) => {
        const run = time * 0.075;
        let pouring = false;
        items.forEach(({ item, cup, coffee, code }, n) => {
            const u = (run + n / COUNT) % 1;
            const x = -3.2 + u * 6.4;
            const isCode = x > 1.6;
            cup.visible = !isCode;
            code.visible = isCode;
            const hop = ramp(2.95, 3.2, x);
            item.position.set(x, 0.5 + Math.sin(hop * Math.PI) * 0.5, BELT);
            item.scale.setScalar(Math.min(ramp(-3.2, -2.9, x), 1 - hop * hop));
            item.rotation.y = isCode ? hop * 3 : 0;
            const full = ramp(-1.75, -1.4, x);
            coffee.position.y = 0.04 + full * 0.24;
            coffee.scale.setScalar(0.86 + full * 0.14);
            coffee.visible = full > 0;
            if (x > -1.78 && x < -1.42) pouring = true;
        });
        pour.visible = pouring;
        marks.forEach((mark, n) => mark.position.set(-3.3 + ((run * 6.4 + n * 0.74) % 6.6), 0.505, BELT));
        needle.rotation.z = Math.sin(time * 1.3) * 0.9 + Math.sin(time * 7) * 0.05;
        lights.forEach((light, n) => light.scale.setScalar(Math.sin(time * 4 + n * 2.1) > 0 ? 1 : 0.72));
        beacon.scale.setScalar(Math.sin(time * 6) > 0 ? 1.15 : 0.8);
        smoke.forEach(({ n, puff }) => {
            const u = (time * 0.4 + n / 3) % 1;
            puff.position.set(1.2 + Math.sin(u * 5 + n) * 0.1, 2.15 + u * 0.9, 0.6);
            puff.scale.setScalar(Math.sin(u * Math.PI) * (0.6 + u));
        });
    });
};

export default machine;
