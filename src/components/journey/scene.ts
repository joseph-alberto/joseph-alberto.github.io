import * as THREE from "three";

/** The front page scene: pen drawings standing in mist, passed one by one as the page scrolls. */
export type JourneyApi = {
    /** `stop` is a position along the stops (0 = first, 1.5 = halfway to the third). `calm` dims the last scene behind the lists. */
    setProgress: (stop: number, calm: number) => void;
    dispose: () => void;
};

type Cut = {
    file: string;
    stop: number;
    /** Size and place, in parts of the view at the stop: height of the main drawing, sideways, upwards, depth in units. */
    size: number;
    dx: number;
    dy: number;
    dz: number;
    /** Largest side of the picture in pixels. */
    px: number;
    /** How much of the edge fades into the mist. */
    soft: number;
    float: number;
    spin?: number;
    kind?: "main" | "ground";
};

export const STOPS = 5;
const GAP = 16;
const VIEW = 8;
const FRAME_MS = 350;
const NAMES = ["bg", "c", "pen", "red", "kopi", "hair", "milk", "leaf", "cut", "tee", "lamp", "tin"];

const CUTS: Cut[] = [
    { file: "journey/astronaut", stop: 0, size: 1, dx: 0, dy: 0, dz: 0, px: 900, soft: 0.02, float: 1.6, kind: "main" },
    { file: "journey/mug", stop: 0, size: 0.2, dx: -0.19, dy: 0.2, dz: 1.2, px: 320, soft: 0.02, float: 2.4, spin: 0.25 },
    { file: "journey/planet", stop: 0, size: 0.36, dx: 0.14, dy: 0.31, dz: -5, px: 360, soft: 0.02, float: 0.8 },
    { file: "notebook", stop: 1, size: 0.9, dx: 0, dy: 0, dz: 0, px: 1000, soft: 0.1, float: 0.7, kind: "main" },
    { file: "rubber-tree", stop: 2, size: 1.05, dx: 0, dy: 0, dz: 0, px: 1000, soft: 0.16, float: 0.4, kind: "main" },
    { file: "apartment", stop: 3, size: 1.1, dx: 0, dy: 0, dz: 0, px: 1000, soft: 0.07, float: 0.5, kind: "main" },
    { file: "journey/moon", stop: 4, size: 0, dx: 0, dy: 0, dz: -1, px: 2000, soft: 0.05, float: 0, kind: "ground" },
    { file: "journey/rocket", stop: 4, size: 0.86, dx: 0.04, dy: 0, dz: -1.2, px: 800, soft: 0.02, float: 0, kind: "main" },
    { file: "journey/ringed", stop: 4, size: 0.46, dx: -0.07, dy: 0.34, dz: -6, px: 620, soft: 0.02, float: 0.9 },
    { file: "journey/planet", stop: 4, size: 0.2, dx: 0.22, dy: 0.42, dz: -5, px: 360, soft: 0.02, float: 0.7 },
];

const NOISE = /* glsl */ `
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+17.;a*=.5;}return v;}
`;

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();

export function createJourney(canvas: HTMLCanvasElement): JourneyApi {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
    const shared = { uTime: { value: 0 }, uBg: { value: new THREE.Color() }, uMist: { value: new THREE.Color() } };
    const pen = new THREE.Color();
    let disposed = false;

    // Far background: slow, soft patches of mist.
    const back = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
            depthTest: false,
            depthWrite: false,
            uniforms: { ...shared, uShift: { value: 0 }, uAspect: { value: 1 } },
            vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`,
            fragmentShader: `uniform vec3 uBg,uMist;uniform float uTime,uShift,uAspect;varying vec2 vUv;${NOISE}
void main(){vec2 p=vec2(vUv.x*uAspect,vUv.y)*1.25;
  float n=fbm(p+vec2(uTime*.012,uShift*.5-uTime*.006));
  float m=smoothstep(.36,.8,n)*.5;
  gl_FragColor=vec4(mix(uBg,uMist,m),1.);
  #include <colorspace_fragment>
}`,
        }),
    );
    back.renderOrder = -10;
    back.frustumCulled = false;
    scene.add(back);

    // Drifting sheets of mist between the drawings.
    const mistGeo = new THREE.PlaneGeometry(1, 1);
    const mistMat = (seed: number, low: number) =>
        new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: { ...shared, uSeed: { value: seed }, uAlpha: { value: 0 }, uLow: { value: low } },
            vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
            fragmentShader: `uniform vec3 uMist;uniform float uTime,uSeed,uAlpha,uLow;varying vec2 vUv;${NOISE}
void main(){vec2 p=vUv*vec2(5.,2.2)+uSeed;
  float n=fbm(p+vec2(uTime*.03,uTime*.008));
  float edge=smoothstep(0.,.25,vUv.x)*smoothstep(0.,.25,1.-vUv.x)*smoothstep(0.,.3,vUv.y)*smoothstep(0.,.3,1.-vUv.y);
  float low=mix(1.,smoothstep(.95,.2,vUv.y),uLow);
  float a=smoothstep(.36,.8,n)*edge*low*uAlpha;
  gl_FragColor=vec4(uMist,a);
  #include <colorspace_fragment>
}`,
        });
    const mists: { mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>; z: number; strength: number }[] = [];
    const addMist = (z: number, y: number, strength: number, low = 0) => {
        const mesh = new THREE.Mesh(mistGeo, mistMat(mists.length * 7.3, low));
        mesh.position.set(0, y, z);
        mesh.scale.set(44, 15, 1);
        scene.add(mesh);
        mists.push({ mesh, z, strength });
    };
    for (let stop = 0; stop < STOPS - 1; stop++) {
        addMist(-stop * GAP - GAP * 0.42, 0.6, 0.62);
        addMist(-stop * GAP - GAP * 0.72, -0.8, 0.7);
    }
    addMist(-(STOPS - 1) * GAP + 2.2, -2.6, 0.75, 1);
    addMist(-(STOPS - 1) * GAP - 3.5, -1.2, 0.5, 1);

    // Specks of chalk dust that give the mist some depth.
    const dustGeo = new THREE.BufferGeometry();
    const dustCount = 520;
    const dust = new Float32Array(dustCount * 3);
    const random = (() => {
        let seed = 7;
        return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    })();
    for (let i = 0; i < dustCount; i++) {
        dust[i * 3] = (random() - 0.5) * 22;
        dust[i * 3 + 1] = (random() - 0.5) * 11;
        dust[i * 3 + 2] = VIEW - random() * (STOPS * GAP + 6);
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const dot = document.createElement("canvas");
    dot.width = dot.height = 32;
    const dotPen = dot.getContext("2d")!;
    const glow = dotPen.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, "#fff");
    glow.addColorStop(0.45, "rgba(255,255,255,.8)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    dotPen.fillStyle = glow;
    dotPen.fillRect(0, 0, 32, 32);
    const dotMap = new THREE.CanvasTexture(dot);
    const dustMat = new THREE.PointsMaterial({ size: 0.05, map: dotMap, transparent: true, opacity: 0.55, depthWrite: false });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);
    scene.fog = new THREE.Fog(0x000000, 5, 21);

    // The drawings.
    const cutGeo = new THREE.PlaneGeometry(1, 1);
    const cutMat = (soft: number) =>
        new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            premultipliedAlpha: true,
            uniforms: { ...shared, map: { value: null }, uFog: { value: 1 }, uAlpha: { value: 0 }, uSoft: { value: soft }, uSeed: { value: random() * 20 } },
            vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
            fragmentShader: `uniform sampler2D map;uniform vec3 uBg;uniform float uTime,uFog,uAlpha,uSoft,uSeed;varying vec2 vUv;${NOISE}
void main(){
  vec4 t=texture2D(map,vUv,uFog*5.);
  float n=fbm(vUv*3.+uSeed+vec2(uTime*.04,-uTime*.015));
  float s=uSoft*(.55+n);
  float edge=smoothstep(0.,s,vUv.x)*smoothstep(0.,s,1.-vUv.x)*smoothstep(0.,s,vUv.y)*smoothstep(0.,s,1.-vUv.y);
  float wisp=1.-smoothstep(.5,.85,n)*.55*mix(.2,1.,1.-vUv.y)*min(1.,uSoft*12.);
  float a=uAlpha*edge*wisp*(1.-uFog*.85);
  vec3 col=mix(t.rgb,uBg*t.a,uFog*.7);
  gl_FragColor=vec4(col*a,t.a*a);
  #include <colorspace_fragment>
}`,
        });

    type Placed = { cut: Cut; mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>; frames: THREE.Texture[]; aspect: number; base: THREE.Vector3; phase: number };
    const placed: Placed[] = CUTS.map((cut, index) => {
        const mesh = new THREE.Mesh(cutGeo, cutMat(cut.soft));
        mesh.visible = false;
        scene.add(mesh);
        return { cut, mesh, frames: [], aspect: 1, base: new THREE.Vector3(), phase: index * 1.7 };
    });

    // Loading: each drawing has three hand-drawn shapes that take turns. They are painted to pictures in the theme's colours.
    const sources = new Map<string, Promise<string>>();
    const source = (file: string) => {
        if (!sources.has(file)) sources.set(file, fetch(`/drawings/${file}.svg`).then((res) => (res.ok ? res.text() : Promise.reject(new Error(`${file}: ${res.status}`)))));
        return sources.get(file)!;
    };
    const paint = async (svg: string, frame: number, colors: Record<string, string>, px: number) => {
        const box = /viewBox="([^"]+)"/.exec(svg)?.[1].split(/[\s,]+/).map(Number) ?? [0, 0, 100, 100];
        const scale = px / Math.max(box[2], box[3]);
        const width = Math.round(box[2] * scale);
        const height = Math.round(box[3] * scale);
        let text = svg.replace(/var\(--([a-z]+)\)/g, (_, name: string) => colors[name] ?? "#888");
        if (frame) text = text.replace(/ d="[^"]*" data-b="([^"]*)" data-c="([^"]*)"/g, (_, b: string, c: string) => ` d="${frame === 1 ? b : c}"`);
        text = text.replace(/^<svg\b/, `<svg width="${width}" height="${height}"`);
        if (!/xmlns=/.test(text.slice(0, 300))) text = text.replace(/^<svg\b/, `<svg xmlns="http://www.w3.org/2000/svg"`);
        const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
        try {
            const image = new Image();
            image.src = url;
            await image.decode();
            const pad = Math.round(Math.max(width, height) * 0.03);
            const board = document.createElement("canvas");
            board.width = width + pad * 2;
            board.height = height + pad * 2;
            board.getContext("2d")!.drawImage(image, pad, pad, width, height);
            const texture = new THREE.CanvasTexture(board);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.premultiplyAlpha = true;
            texture.anisotropy = 4;
            return { texture, aspect: board.width / board.height };
        } finally {
            URL.revokeObjectURL(url);
        }
    };

    let paintRun = 0;
    const paintAll = async () => {
        const run = ++paintRun;
        const colors = Object.fromEntries(NAMES.map((name) => [name, cssVar(name)]));
        const small = window.innerWidth < 760 ? 0.62 : 1;
        const fresh = new Map<Placed, THREE.Texture[]>();
        for (let frame = 0; frame < 3; frame++) {
            for (const item of placed) {
                try {
                    const { texture, aspect } = await paint(await source(item.cut.file), frame, colors, item.cut.px * small);
                    if (disposed || run !== paintRun) return texture.dispose();
                    item.aspect = aspect;
                    if (!fresh.has(item)) fresh.set(item, []);
                    fresh.get(item)!.push(texture);
                    if (frame === 0) {
                        const old = item.frames;
                        item.frames = fresh.get(item)!;
                        item.mesh.material.uniforms.map.value = texture;
                        item.mesh.visible = true;
                        old.forEach((one) => one.dispose());
                        layout();
                    }
                } catch (error) {
                    console.error("Drawing failed to load", error);
                }
            }
            if (still.matches) return;
        }
    };

    const applyTheme = () => {
        const light = document.documentElement.dataset.theme === "light";
        shared.uBg.value.set(cssVar("bg") || "#17191b");
        shared.uMist.value.copy(shared.uBg.value).lerp(new THREE.Color(light ? "#7d878c" : "#a9bcc4"), light ? 0.24 : 0.17);
        pen.set(cssVar("pen") || "#e9e6df");
        dustMat.color.copy(pen);
        (scene.fog as THREE.Fog).color.copy(shared.uBg.value);
        void paintAll();
    };

    // Layout depends on the size of the window.
    let viewW = 1;
    let viewH = 1;
    let wide = true;
    let horizon = 0;
    const layout = () => {
        viewH = 2 * VIEW * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        viewW = viewH * camera.aspect;
        wide = camera.aspect > 1.05;
        const centerX = wide ? viewW * 0.23 : 0;
        const centerY = wide ? -viewH * 0.02 : viewH * 0.12;
        const mainH = wide ? viewH * 0.6 : viewH * 0.36;
        const maxW = wide ? viewW * 0.44 : viewW * 0.82;
        for (const item of placed) {
            const { cut, mesh, aspect } = item;
            const z = -cut.stop * GAP + cut.dz;
            // Things further back are drawn bigger so they look the size they were given.
            const far = (VIEW - cut.dz) / VIEW;
            if (cut.kind === "ground") {
                const width = viewW * 1.3 * far;
                mesh.scale.set(width, width / aspect, 1);
                const height = width / aspect;
                item.base.set(0, (-viewH / 2) * far + height * 0.5 - height * 0.12, z);
                // The horizon, as the camera at the stop sees it.
                horizon = (item.base.y + height * 0.5 - height * 0.2) / far;
                continue;
            }
            const last = cut.stop === STOPS - 1 && cut.kind === "main";
            let height = mainH * cut.size * (last && !wide ? 0.8 : 1);
            if (cut.kind === "main" && height * aspect > maxW) height = maxW / aspect;
            mesh.scale.set(height * aspect * far, height * far, 1);
            let y = centerY + cut.dy * viewH;
            // The rocket stands on the moon.
            if (last) y = horizon + height * 0.47;
            // On a narrow screen the rocket moves aside so the words stay readable.
            item.base.set((last && !wide ? viewW * 0.24 : centerX + cut.dx * viewW) * far, y * far, z);
        }
    };

    const resize = () => {
        const { clientWidth: width, clientHeight: height } = canvas;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        (back.material as THREE.ShaderMaterial).uniforms.uAspect.value = camera.aspect;
        layout();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    resize();

    // Movement.
    let wanted = 0;
    let at = 0;
    let calm = 0;
    let calmAt = 0;
    const pointer = new THREE.Vector2();
    const lean = new THREE.Vector2();
    const onPointer = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        pointer.set((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let frame = 0;
    let frameAt = 0;
    let last = performance.now();
    let time = 0;
    let raf = 0;
    const smooth = (a: number, b: number, x: number) => {
        const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
        return t * t * (3 - 2 * t);
    };

    const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (document.hidden) return void (last = now);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const calmly = still.matches;
        if (!calmly) time += dt;
        shared.uTime.value = time;

        const ease = 1 - Math.exp(-dt * (calmly ? 30 : 4.5));
        at += (wanted - at) * ease;
        calmAt += (calm - calmAt) * ease;
        lean.lerp(pointer, 1 - Math.exp(-dt * 3));
        const camZ = VIEW - at * GAP;
        camera.position.set(lean.x * 0.45, -lean.y * 0.28 - calmAt * 0.25, camZ);
        camera.rotation.set(lean.y * 0.012, -lean.x * 0.02, 0);
        (back.material as THREE.ShaderMaterial).uniforms.uShift.value = at;

        if (!calmly && now - frameAt > FRAME_MS) {
            frameAt = now;
            frame = (frame + 1) % 3;
            for (const item of placed) {
                const texture = item.frames[frame];
                if (texture) item.mesh.material.uniforms.map.value = texture;
            }
        }

        const dim = (wide ? 1 : 0.6) * (1 - calmAt * 0.5);
        for (const item of placed) {
            const { cut, mesh, base, phase } = item;
            const dist = camZ - base.z;
            const fog = smooth(VIEW + 1.5, VIEW + GAP * 0.8, dist);
            const near = smooth(2.2, 5, dist);
            const uniforms = mesh.material.uniforms;
            uniforms.uFog.value = fog;
            uniforms.uAlpha.value = near * dim;
            mesh.visible = item.frames.length > 0 && near * (1 - fog) > 0.004;
            mesh.position.set(base.x + Math.sin(time * 0.31 + phase) * 0.03 * cut.float, base.y + Math.sin(time * 0.5 + phase * 2) * 0.07 * cut.float, base.z);
            mesh.rotation.z = Math.sin(time * 0.37 + phase) * 0.025 * cut.float + (cut.spin ? Math.sin(time * cut.spin) * 0.35 : 0);
        }
        for (const { mesh, z, strength } of mists) {
            const dist = camZ - z;
            mesh.material.uniforms.uAlpha.value = strength * smooth(0.6, 5, dist) * (1 - smooth(GAP * 1.1, GAP * 1.7, dist));
            mesh.visible = dist > 0.6 && dist < GAP * 1.7;
        }
        dustPoints.position.y = Math.sin(time * 0.07) * 0.5;
        dustPoints.position.x = Math.cos(time * 0.05) * 0.4;
        renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    const themes = new MutationObserver(applyTheme);
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    applyTheme();

    return {
        setProgress: (stop, quiet) => {
            wanted = Math.min(STOPS - 1, Math.max(0, stop));
            calm = Math.min(1, Math.max(0, quiet));
        },
        dispose: () => {
            disposed = true;
            cancelAnimationFrame(raf);
            sizes.disconnect();
            themes.disconnect();
            window.removeEventListener("pointermove", onPointer);
            placed.forEach((item) => {
                item.frames.forEach((texture) => texture.dispose());
                item.mesh.material.dispose();
            });
            mists.forEach(({ mesh }) => mesh.material.dispose());
            [cutGeo, mistGeo, dustGeo, back.geometry].forEach((geometry) => geometry.dispose());
            (back.material as THREE.Material).dispose();
            dustMat.dispose();
            dotMap.dispose();
            renderer.dispose();
        },
    };
}
