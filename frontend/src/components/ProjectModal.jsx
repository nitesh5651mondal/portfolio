import { useEffect, useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
    const [phase, setPhase] = useState("loading");
    const [pct, setPct] = useState(0);

    useEffect(() => {
        const lenis = window.__lenis;
        lenis?.stop();
        const controls = animate(0, 100, {
            duration: 1.4,
            ease: [0.65, 0, 0.35, 1],
            onUpdate: (v) => setPct(Math.round(v)),
            onComplete: () => setTimeout(() => setPhase("ready"), 220),
        });
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            controls.stop();
            lenis?.start();
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose]);

    const repoName = project.repo.replace(/^https:\/\/(www\.)?/, "");

    return (
        <motion.div
            data-testid="project-modal"
            className="fixed inset-0 z-[160] bg-black/85 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <button
                onClick={onClose}
                data-testid="project-modal-close"
                aria-label="Close project details"
                className="fixed top-5 right-5 z-10 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-[#f2f2f2] hover:bg-[#00f0ff] hover:text-[#050505] hover:border-[#00f0ff] transition-colors duration-300"
            >
                <X size={18} />
            </button>

            <div className="absolute inset-0 overflow-y-auto">
                <AnimatePresence mode="wait">
                    {phase === "loading" ? (
                        <motion.div
                            key="loading"
                            className="min-h-full flex flex-col items-center justify-center gap-7 px-6 text-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, y: -24 }}
                            transition={{ duration: 0.3 }}
                            data-testid="project-modal-loading"
                        >
                            <p className="text-[11px] md:text-xs tracking-[0.2em] text-[#8a8a8a] break-all">
                                <span className="text-[#00f0ff]">$</span> git clone {repoName}
                            </p>
                            <p
                                className="font-display leading-none text-[#f2f2f2] text-7xl md:text-9xl tabular-nums"
                                data-testid="project-modal-counter"
                            >
                                {pct}
                                <span className="text-[#00f0ff]">%</span>
                            </p>
                            <div className="h-px w-full max-w-md bg-white/10 relative overflow-hidden">
                                <div
                                    className="absolute inset-y-0 left-0 bg-[#00f0ff]"
                                    style={{ width: `${pct}%` }}
                                />
                            </div>
                            <p className="text-[10px] tracking-[0.3em] text-[#8a8a8a]">
                                COMPILING PROJECT_ <span className="text-[#00f0ff]">{pct}% / 100%</span>
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="ready"
                            data-testid="project-modal-content"
                            className="min-h-full flex items-start justify-center px-5 md:px-10 py-16 md:py-20"
                            initial={{ opacity: 0, y: 48 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="w-full max-w-4xl">
                                <div className="img-frame relative overflow-hidden border border-white/10">
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                        className="w-full h-52 md:h-72 object-cover"
                                        data-testid="project-modal-img"
                                    />
                                    <span className="absolute left-2 top-2 h-5 w-5 border-l-2 border-t-2 border-[#00f0ff]" />
                                    <span className="absolute right-2 bottom-2 h-5 w-5 border-b-2 border-r-2 border-[#00f0ff]" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent" />
                                    <p className="absolute bottom-4 left-5 text-[10px] tracking-[0.25em] text-[#00f0ff]">
                                        {project.index} /// {project.status}
                                    </p>
                                </div>

                                <h3
                                    className="font-display uppercase text-4xl md:text-6xl leading-[0.95] mt-8 text-[#f2f2f2]"
                                    data-testid="project-modal-title"
                                >
                                    {project.title}
                                </h3>
                                <p className="mt-2 text-[11px] tracking-[0.25em] text-[#8a8a8a]">
                                    {project.subtitle} — {project.year}
                                </p>

                                <p className="mt-6 text-sm md:text-base leading-7 text-[#b5b5b5]">
                                    {project.overview}
                                </p>

                                {project.how && (
                                    <div className="mt-8 border border-white/10 bg-[#0c0c0c] p-5 md:p-6 text-xs md:text-sm leading-6">
                                        <p>
                                            <span className="text-[#00f0ff]">$</span> how_it_works
                                        </p>
                                        <p className="mt-2 text-[#b5b5b5]">{project.how}</p>
                                    </div>
                                )}

                                <p className="mt-8 text-[10px] tracking-[0.3em] text-[#00f0ff]">KEY FEATURES</p>
                                <div className="mt-4 space-y-2.5">
                                    {project.features.map((f, i) => (
                                        <p
                                            key={f}
                                            className="text-xs md:text-sm text-[#b5b5b5] flex gap-3 leading-6"
                                            data-testid={`project-modal-feature-${i + 1}`}
                                        >
                                            <span className="text-[#00f0ff] shrink-0">[+]</span>
                                            {f}
                                        </p>
                                    ))}
                                </div>

                                <p className="mt-8 text-[10px] tracking-[0.3em] text-[#00f0ff]">STACK</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.stack.map((s) => (
                                        <span
                                            key={s}
                                            className="border border-white/15 px-4 py-2 text-[11px] tracking-[0.12em] text-[#f2f2f2]"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>

                                <p className="mt-8 text-xs md:text-sm text-[#00f0ff] leading-6" data-testid="project-modal-outcome">
                                    /// {project.outcome}
                                </p>

                                <div className="mt-10 flex flex-wrap gap-3 pb-6">
                                    <a
                                        href={project.repo}
                                        target="_blank"
                                        rel="noreferrer"
                                        data-testid="project-modal-github"
                                        className="group relative inline-flex items-center gap-3 border border-[#00f0ff] bg-[#00f0ff] px-7 py-4 text-[11px] tracking-[0.2em] text-[#050505] overflow-hidden"
                                    >
                                        <span className="relative z-10 flex items-center gap-2 group-hover:text-[#00f0ff] transition-colors duration-300">
                                            VIEW ON GITHUB <ArrowUpRight size={14} />
                                        </span>
                                        <span className="absolute inset-0 translate-y-full bg-[#050505] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                                    </a>
                                    <button
                                        onClick={onClose}
                                        data-testid="project-modal-close-bottom"
                                        className="border border-white/25 px-7 py-4 text-[11px] tracking-[0.2em] text-[#f2f2f2] hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors duration-300"
                                    >
                                        CLOSE
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
