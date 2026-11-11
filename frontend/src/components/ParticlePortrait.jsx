import { useEffect, useRef } from "react";
import profileImg from "@/assets/profile.png";

/**
 * Interactive particle portrait — samples the user's photo into dots that
 * repel from the cursor and spring back, rendered on a raw canvas loop.
 */
export default function ParticlePortrait({ className = "" }) {
    const canvasRef = useRef(null);
    const wrapRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const wrap = wrapRef.current;
        if (!canvas || !wrap) return;
        const ctx = canvas.getContext("2d");

        let particles = [];
        let raf = 0;
        let running = true;
        let W = 0;
        let H = 0;
        const mouse = { x: -9999, y: -9999 };

        const SAMPLE = 6; // px between samples at source resolution

        const build = () => {
            const img = new Image();
            img.src = profileImg;
            img.onload = () => {
                const src = document.createElement("canvas");
                const S = 480;
                src.width = S;
                src.height = S;
                const sctx = src.getContext("2d");
                sctx.fillStyle = "#050505";
                sctx.fillRect(0, 0, S, S);
                sctx.drawImage(img, 0, 0, S, S);
                const data = sctx.getImageData(0, 0, S, S).data;

                particles = [];
                for (let y = 0; y < S; y += SAMPLE) {
                    for (let x = 0; x < S; x += SAMPLE) {
                        const i = (y * S + x) * 4;
                        const r = data[i];
                        const g = data[i + 1];
                        const b = data[i + 2];
                        const a = data[i + 3];
                        const isBg = a < 120 || (r > 242 && g > 242 && b > 242);
                        if (isBg) continue;
                        particles.push({
                            ox: x, oy: y,
                            x: Math.random() * S,
                            y: Math.random() * S,
                            vx: 0, vy: 0,
                            c: `rgb(${r},${g},${b})`,
                            ph: Math.random() * Math.PI * 2,
                        });
                    }
                }
                resize();
                loop();
            };
        };

        const resize = () => {
            const rect = wrap.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = rect.width;
            H = rect.height;
            canvas.width = W * dpr;
            canvas.height = H * dpr;
            canvas.style.width = `${W}px`;
            canvas.style.height = `${H}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const onMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 480;
            mouse.y = ((e.clientY - rect.top) / rect.height) * 480;
        };
        const onLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };

        let t = 0;
        const loop = () => {
            if (!running) return;
            t += 0.011;
            ctx.clearRect(0, 0, W, H);
            const s = Math.max(W, 1) / 480;
            const dot = Math.max(1.6, 2.4 * s);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                const wobbleX = Math.sin(t + p.ph) * 1.4;
                const wobbleY = Math.cos(t * 0.9 + p.ph) * 1.4;

                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist2 = dx * dx + dy * dy;
                if (dist2 < 8100) {
                    const dist = Math.sqrt(dist2) || 1;
                    const f = ((90 - dist) / 90) * 3.2;
                    p.vx += (dx / dist) * f;
                    p.vy += (dy / dist) * f;
                }

                p.vx += (p.ox + wobbleX - p.x) * 0.022;
                p.vy += (p.oy + wobbleY - p.y) * 0.022;
                p.vx *= 0.86;
                p.vy *= 0.86;
                p.x += p.vx;
                p.y += p.vy;

                ctx.fillStyle = p.c;
                ctx.fillRect(p.x * s, p.y * s, dot, dot);
            }
            raf = requestAnimationFrame(loop);
        };

        const ro = new ResizeObserver(resize);
        ro.observe(wrap);
        canvas.addEventListener("mousemove", onMove);
        canvas.addEventListener("mouseleave", onLeave);
        build();

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            ro.disconnect();
            canvas.removeEventListener("mousemove", onMove);
            canvas.removeEventListener("mouseleave", onLeave);
        };
    }, []);

    return (
        <div ref={wrapRef} className={`relative ${className}`} data-testid="particle-portrait">
            <canvas
                ref={canvasRef}
                data-testid="particle-portrait-canvas"
                className="block h-full w-full"
                aria-label="Interactive particle portrait of Nitesh Mondal"
            />
            {/* corner brackets */}
            <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#00f0ff]" />
            <span className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#00f0ff]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#00f0ff]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#00f0ff]" />
        </div>
    );
}
