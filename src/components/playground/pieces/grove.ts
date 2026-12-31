import type { Piece } from "../kit";

/** A floating island of rubber trees: latex drips into cups and a small truck carries it round. */
const grove: Piece = (s) => {
    s.frame(9.6, 0.9);
    s.ground(-3.6);
    const r = s.root;
    const white = 0xf7f4ec;

    // Island
    s.tube(r, 3.4, 3.15, 0.5, 0x9fd08a, [0, -0.25, 0], undefined, 48);
    s.tube(r, 3.15, 2.2, 0.9, 0xb98455, [0, -0.95, 0], undefined, 48);
    s.tube(r, 2.2, 0.8, 1, 0x9b6a45, [0, -1.9, 0], undefined, 48);
    s.tube(r, 2.85, 2.85, 0.02, 0xead9a8, [0, 0.01, 0], undefined, 48);
    s.tube(r, 2.2, 2.2, 0.03, 0x9fd08a, [0, 0.015, 0], undefined, 48);
    s.each((time) => (r.position.y = Math.sin(time * 0.7) * 0.12));

    // Trees
    const spots: [number, number, number][] = [[-1.5, -0.6, 1], [-0.7, -1.6, 0.9], [0.9, -1.5, 1.05], [1.6, -0.3, 0.92], [1.2, 1.1, 1], [-0.2, 1.6, 0.9], [-1.4, 0.9, 1.08]];
    spots.forEach(([x, z, tall], n) => {
        const tree = s.group(r, [x, 0, z], [0, n * 1.3, 0]);
        s.tube(tree, 0.08, 0.13, 1.8 * tall, 0xcdbba3, [0, 0.9 * tall, 0]);
        s.box(tree, [0.02, 0.05, 0.3], 0x8a5a38, [0.1, 0.78, 0], [0.6, 0, 0], 0.01);
        s.tube(tree, 0.085, 0.065, 0.1, white, [0.17, 0.5, 0.06]);
        const drop = s.ball(tree, 0.032, white);
        const top = s.group(tree, [0, 1.8 * tall, 0]);
        s.ball(top, 0.5, 0x5aa469, [0, 0.22, 0]);
        s.ball(top, 0.36, 0x6fbf73, [0.32, 0.05, 0.16]);
        s.ball(top, 0.34, 0x4c9160, [-0.28, 0.08, -0.16]);
        s.each((time) => {
            const u = (time * 0.5 + n * 0.37) % 1;
            drop.position.set(0.16, 0.74 - u * u * 0.2, 0.06);
            drop.scale.setScalar(u < 0.9 ? 1 : (1 - u) * 10);
            top.rotation.z = Math.sin(time * 0.9 + n) * 0.04;
            top.rotation.x = Math.cos(time * 0.7 + n * 2) * 0.03;
        });
    });

    // Collection hut
    const hut = s.group(r, [0.05, 0, -0.1], [0, 0.5, 0]);
    s.box(hut, [1.1, 0.7, 0.9], 0xf3e6cf, [0, 0.35, 0], undefined, 0.05);
    s.tube(hut, 0, 0.95, 0.5, 0xd9604f, [0, 0.95, 0], [0, Math.PI / 4, 0], 4);
    s.box(hut, [0.26, 0.42, 0.03], 0x8a5a38, [0.15, 0.21, 0.455], undefined, 0.02);
    s.box(hut, [0.22, 0.2, 0.03], 0x8ecae6, [-0.3, 0.42, 0.455], undefined, 0.02);
    for (const [x, z] of [[0.85, 0.2], [0.85, -0.2], [1.12, 0]]) s.tube(hut, 0.13, 0.11, 0.26, white, [x, 0.13, z]);

    // The truck that carries the latex to the factory
    const lap = s.group(r);
    const truck = s.group(lap, [2.52, 0.02, 0]);
    s.box(truck, [0.42, 0.36, 0.36], 0xd9604f, [0, 0.33, 0.33], undefined, 0.07);
    s.box(truck, [0.34, 0.14, 0.03], 0x8ecae6, [0, 0.4, 0.51], undefined, 0.01);
    s.box(truck, [0.42, 0.14, 0.62], 0xf2c84b, [0, 0.22, -0.17], undefined, 0.04);
    for (const z of [-0.33, -0.12]) s.tube(truck, 0.1, 0.09, 0.2, white, [0, 0.38, z]);
    const wheels = [[-0.22, 0.3], [0.22, 0.3], [-0.22, -0.3], [0.22, -0.3]].map(([x, z]) => s.tube(truck, 0.09, 0.09, 0.07, 0x30343b, [x, 0.09, z], [0, 0, Math.PI / 2], 16));
    s.each((time) => {
        lap.rotation.y = -time * 0.45;
        truck.position.y = 0.02 + Math.abs(Math.sin(time * 9)) * 0.012;
        wheels.forEach((wheel) => (wheel.rotation.x = time * 6));
    });

    // Clouds
    [0, 1].forEach((n) => {
        const orbit = s.group(r, [0, 3.5 + n * 0.5, 0]);
        const cloud = s.group(orbit, [2.2 - n * 0.5, 0, 0]);
        s.ball(cloud, 0.42, white, [0, 0, 0], [1.2, 0.8, 1]);
        s.ball(cloud, 0.32, white, [0.42, -0.05, 0.1]);
        s.ball(cloud, 0.28, white, [-0.4, -0.06, -0.05]);
        s.each((time) => (orbit.rotation.y = n * 3.3 + time * (0.12 + n * 0.05)));
    });
};

export default grove;
