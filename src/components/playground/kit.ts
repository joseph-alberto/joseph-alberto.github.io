import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** A small stage for the playground: a soft-lit table that a piece builds a diorama on. */
export type V3 = [number, number, number];
export type Tick = (time: number, delta: number) => void;
export type Piece = (stage: Stage) => void;
type Paint = number | THREE.Material;

export type Stage = {
    /** Everything a piece makes goes in here. */
    root: THREE.Group;
    /** How much of the world fits on screen, top to bottom, and the height the camera looks at. */
    frame: (height: number, lookAt?: number) => void;
    /** How far the table may be turned to each side, for pieces with a back that should stay hidden. */
    swing: (limit: number) => void;
    /** Height of the floor that catches the shadow. */
    ground: (y: number) => void;
    each: (tick: Tick) => void;
    mat: (color: number, options?: THREE.MeshStandardMaterialParameters) => THREE.MeshStandardMaterial;
    glow: (color: number, map?: THREE.Texture) => THREE.MeshBasicMaterial;
    box: (parent: THREE.Object3D, size: V3, paint: Paint, at?: V3, turn?: V3, round?: number) => THREE.Mesh;
    tube: (parent: THREE.Object3D, top: number, bottom: number, height: number, paint: Paint, at?: V3, turn?: V3, sides?: number) => THREE.Mesh;
    ball: (parent: THREE.Object3D, radius: number, paint: Paint, at?: V3, squash?: V3) => THREE.Mesh;
    ring: (parent: THREE.Object3D, radius: number, thick: number, paint: Paint, at?: V3, turn?: V3, arc?: number) => THREE.Mesh;
    group: (parent: THREE.Object3D, at?: V3, turn?: V3) => THREE.Group;
    /** A picture drawn with canvas; call `redraw` after drawing on it again. */
    board: (width: number, height: number, draw: (pen: CanvasRenderingContext2D) => void) => { map: THREE.CanvasTexture; redraw: (draw: (pen: CanvasRenderingContext2D) => void) => void };
};

export type Table = {
    /** Clears the table and lets a piece build on it. */
    show: (piece: Piece | null) => void;
    dispose: () => void;
};

export function createTable(canvas: HTMLCanvasElement, { drag = false, room = 1 }: { drag?: boolean; room?: number } = {}): Table {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearAlpha(0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc4dc, 2.1));
    const sun = new THREE.DirectionalLight(0xfff3e2, 2.5);
    sun.position.set(3.5, 13, 8.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.radius = 5;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
    scene.add(sun);

    // The turntable, and a soft shadow on the "floor" under it.
    const turntable = new THREE.Group();
    scene.add(turntable);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.16 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    let root = new THREE.Group();
    let ticks: Tick[] = [];
    let view = 9;
    let look = 1;
    let reach = Infinity;
    const owned = new Set<{ dispose: () => void }>();
    const mats = new Map<string, THREE.MeshStandardMaterial>();
    const keep = <T extends { dispose: () => void }>(thing: T) => (owned.add(thing), thing);

    const mesh = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, paint: Paint, at?: V3, turn?: V3) => {
        const made = new THREE.Mesh(keep(geometry), typeof paint === "number" ? stage.mat(paint) : paint);
        if (at) made.position.set(...at);
        if (turn) made.rotation.set(...turn);
        const lit = !(made.material instanceof THREE.MeshBasicMaterial);
        made.castShadow = lit;
        made.receiveShadow = lit;
        parent.add(made);
        return made;
    };

    const stage: Stage = {
        get root() {
            return root;
        },
        frame: (height, lookAt = 1) => {
            view = height;
            look = lookAt;
            resize();
        },
        swing: (limit) => void (reach = limit),
        ground: (y) => void (floor.position.y = y),
        each: (tick) => void ticks.push(tick),
        mat: (color, options) => {
            const key = color + JSON.stringify(options ?? "");
            if (!mats.has(key)) mats.set(key, keep(new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0, ...options })));
            return mats.get(key)!;
        },
        glow: (color, map) => keep(new THREE.MeshBasicMaterial({ color, map, toneMapped: false })),
        box: (parent, size, paint, at, turn, round = 0.06) =>
            mesh(parent, round > 0 ? new RoundedBoxGeometry(size[0], size[1], size[2], 3, Math.min(round, Math.min(...size) / 2 - 0.001)) : new THREE.BoxGeometry(...size), paint, at, turn),
        tube: (parent, top, bottom, height, paint, at, turn, sides = 28) => mesh(parent, new THREE.CylinderGeometry(top, bottom, height, sides), paint, at, turn),
        ball: (parent, radius, paint, at, squash) => {
            const geometry = new THREE.SphereGeometry(radius, 28, 20);
            if (squash) geometry.scale(...squash);
            return mesh(parent, geometry, paint, at);
        },
        ring: (parent, radius, thick, paint, at, turn, arc = Math.PI * 2) => mesh(parent, new THREE.TorusGeometry(radius, thick, 12, 40, arc), paint, at, turn),
        group: (parent, at, turn) => {
            const made = new THREE.Group();
            if (at) made.position.set(...at);
            if (turn) made.rotation.set(...turn);
            parent.add(made);
            return made;
        },
        board: (width, height, draw) => {
            const paper = document.createElement("canvas");
            paper.width = width;
            paper.height = height;
            const pen = paper.getContext("2d")!;
            draw(pen);
            const map = keep(new THREE.CanvasTexture(paper));
            map.colorSpace = THREE.SRGBColorSpace;
            map.anisotropy = 4;
            return {
                map,
                redraw: (again) => {
                    again(pen);
                    map.needsUpdate = true;
                },
            };
        },
    };

    const clear = () => {
        turntable.remove(root);
        owned.forEach((thing) => thing.dispose());
        owned.clear();
        mats.clear();
        ticks = [];
        floor.position.y = -0.02;
        reach = Infinity;
        root = new THREE.Group();
        turntable.add(root);
    };

    const resize = () => {
        const { clientWidth: width, clientHeight: height } = canvas;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        const aspect = width / height;
        // On a tall screen the piece is as wide as the screen instead.
        const tall = Math.max(view, (view * 1.05) / aspect) * room;
        Object.assign(camera, { left: (-tall * aspect) / 2, right: (tall * aspect) / 2, top: tall / 2, bottom: -tall / 2 });
        camera.position.set(20, 17 + look, 20);
        camera.lookAt(0, look, 0);
        camera.updateProjectionMatrix();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);

    // Dragging turns the table; left alone it sways slowly.
    let turn = 0;
    let turnTo = 0;
    let held: { id: number; x: number } | null = null;
    let letGo = -1e9;
    const down = (event: PointerEvent) => {
        held = { id: event.pointerId, x: event.clientX };
        canvas.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
        if (!held || held.id !== event.pointerId) return;
        turnTo = Math.min(reach, Math.max(-reach, turnTo + (event.clientX - held.x) * 0.006));
        held.x = event.clientX;
    };
    const up = (event: PointerEvent) => {
        if (held?.id !== event.pointerId) return;
        held = null;
        letGo = performance.now();
    };
    if (drag) {
        canvas.addEventListener("pointerdown", down);
        canvas.addEventListener("pointermove", move);
        canvas.addEventListener("pointerup", up);
        canvas.addEventListener("pointercancel", up);
    }

    let raf = 0;
    let last = performance.now();
    let time = 0;
    let appear = 0;
    const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (document.hidden) return void (last = now);
        const delta = Math.min(0.05, (now - last) / 1000);
        last = now;
        const moving = !still.matches;
        if (moving) time += delta;
        ticks.forEach((tick) => tick(time, moving ? delta : 0));

        if (!held && moving && now - letGo > 2500) turnTo += (Math.sin(time * 0.35) * 0.32 - turnTo) * Math.min(1, delta * 0.8);
        turn += (turnTo - turn) * (1 - Math.exp(-delta * 9));
        turntable.rotation.y = turn;
        // A piece pops up when it is put on the table.
        appear = moving ? Math.min(1, appear + delta * 2.2) : 1;
        const pop = 1 - Math.pow(1 - appear, 3);
        turntable.scale.setScalar(0.86 + 0.14 * pop);
        turntable.position.y = (1 - pop) * -0.5;
        renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return {
        show: (piece) => {
            clear();
            turn = turnTo = 0;
            appear = 0;
            if (piece) piece(stage);
            resize();
        },
        dispose: () => {
            cancelAnimationFrame(raf);
            sizes.disconnect();
            if (drag) {
                canvas.removeEventListener("pointerdown", down);
                canvas.removeEventListener("pointermove", move);
                canvas.removeEventListener("pointerup", up);
                canvas.removeEventListener("pointercancel", up);
            }
            clear();
            floor.geometry.dispose();
            (floor.material as THREE.Material).dispose();
            renderer.dispose();
        },
    };
}
