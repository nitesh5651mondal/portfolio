import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/Marquee";
import ProjectModal from "@/components/ProjectModal";
import { PROJECTS } from "@/data/content";

function ProjectCard({ p, onSelect, className }) {
    return (
        <motion.a
            href={p.repo}
            onClick={(e) => {
                e.preventDefault();
                onSelect(p);
            }}
            data-testid={`project-card-${p.id}`}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative block overflow-hidden border border-white/10 bg-[#0c0c0c] img-frame ${className}`}
        >
            <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                data-testid={`project-img-${p.id}`}
                className="absolute inset-0 h-full w-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-transparent" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#00f0ff]/[0.07]" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-6">
                <span className="text-[11px] tracking-[0.25em] text-[#00f0ff]">{p.index}</span>
                <span className="flex items-center gap-3">
                    <span className="hidden md:inline text-[10px] tracking-[0.2em] text-[#8a8a8a] border border-white/15 px-3 py-1.5 bg-black/60 backdrop-blur-sm">
                        {p.status}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-white/25 bg-black/60 backdrop-blur-sm text-[#f2f2f2] transition-all duration-500 group-hover:bg-[#00f0ff] group-hover:text-[#050505] group-hover:border-[#00f0ff]">
                        <ArrowUpRight size={18} strokeWidth={1.5} />
                    </span>
                </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <p className="text-[10px] tracking-[0.25em] text-[#8a8a8a] mb-2">
                    {p.subtitle} — {p.year}
                </p>
                <h3
                    className="font-display uppercase text-3xl md:text-5xl leading-[0.95] text-[#f2f2f2] group-hover:text-[#00f0ff] transition-colors duration-500"
                    data-testid={`project-title-${p.id}`}
                >
                    {p.title}
                </h3>
                <p className="mt-3 max-w-xl text-[11px] md:text-xs leading-5 text-[#b5b5b5]">
                    {p.desc}
                </p>
                <p className="mt-4 text-[10px] tracking-[0.25em] text-[#00f0ff]/90" data-testid={`project-open-hint-${p.id}`}>
                    CLICK TO OPEN PROJECT →
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                        <span
                            key={t}
                            className="border border-white/15 bg-black/50 px-3 py-1 text-[10px] tracking-[0.15em] text-[#8a8a8a] backdrop-blur-sm"
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.a>
    );
}

export default function Projects() {
    const [active, setActive] = useState(null);

    return (
        <section id="projects" className="py-24 md:py-32" data-testid="projects-section">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between">
                <SectionHeading code="03" sub="SHIPPED & BUILT" title="SELECTED WORKS" testid="projects-heading" />
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="px-5 md:px-10 mt-6 md:mt-0 text-[11px] tracking-[0.2em] text-[#8a8a8a]"
                    data-testid="projects-count"
                >
                    (04) PROJECTS — ML / CV / FULL-STACK
                </motion.p>
            </div>

            <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5">
                <ProjectCard p={PROJECTS[0]} onSelect={setActive} className="md:col-span-7 h-[420px] md:h-[560px]" />
                <ProjectCard p={PROJECTS[1]} onSelect={setActive} className="md:col-span-5 h-[420px] md:h-[560px]" />
                <ProjectCard p={PROJECTS[2]} onSelect={setActive} className="md:col-span-5 h-[420px] md:h-[560px]" />
                <ProjectCard p={PROJECTS[3]} onSelect={setActive} className="md:col-span-7 h-[420px] md:h-[560px]" />
            </div>

            <AnimatePresence>
                {active && (
                    <ProjectModal
                        key={active.id}
                        project={active}
                        onClose={() => setActive(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
