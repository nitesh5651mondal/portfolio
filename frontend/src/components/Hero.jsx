import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import ParticlePortrait from "@/components/ParticlePortrait";
import { IDENTITY } from "@/data/content";
import { scrollToSection } from "@/lib/scroll";

const line = {
    hidden: { y: "112%" },
    show: (i) => ({
        y: "0%",
        transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.12 + i * 0.1 },
    }),
};

export default function Hero({ ready }) {
    const [roleIdx, setRoleIdx] = useState(0);
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);
    const typeY = useTransform(scrollYProgress, [0, 1], [0, -60]);

    useEffect(() => {
        const id = setInterval(
            () => setRoleIdx((i) => (i + 1) % IDENTITY.heroRoles.length),
            2400
        );
        return () => clearInterval(id);
    }, []);

    const anim = ready ? "show" : "hidden";

    return (
        <section
            id="top"
            ref={heroRef}
            className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24 md:pt-28"
        >
            {/* faint grid backdrop */}
            <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.35]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
                    backgroundSize: "72px 72px",
                }}
            />
            <div
                aria-hidden="true"
                className="absolute -right-40 top-1/4 h-[540px] w-[540px] rounded-full opacity-20 blur-[140px]"
                style={{ background: "#00f0ff" }}
            />

            <div className="relative z-10 flex flex-1 flex-col-reverse lg:flex-row items-center justify-between gap-10 px-5 md:px-10 max-w-[1600px] w-full mx-auto">
                {/* LEFT — kinetic type */}
                <motion.div style={{ y: typeY }} className="w-full lg:w-[58%] pt-6 lg:pt-0">
                    <div className="overflow-hidden mb-5">
                        <motion.p
                            variants={line}
                            custom={0}
                            initial="hidden"
                            animate={anim}
                            className="text-[11px] md:text-xs tracking-[0.3em] text-[#8a8a8a]"
                            data-testid="hero-eyebrow"
                        >
                            <span className="text-[#00f0ff]">///</span> PORTFOLIO — {IDENTITY.location.toUpperCase()}
                        </motion.p>
                    </div>

                    <h1 className="font-display uppercase leading-[0.86] text-[19vw] lg:text-[9.5rem] xl:text-[11rem]">
                        <span className="block overflow-hidden">
                            <motion.span
                                variants={line}
                                custom={1}
                                initial="hidden"
                                animate={anim}
                                className="block"
                                data-testid="hero-firstname"
                            >
                                NITESH
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden">
                            <motion.span
                                variants={line}
                                custom={2}
                                initial="hidden"
                                animate={anim}
                                className="block text-outline"
                                data-testid="hero-lastname"
                            >
                                MONDAL
                            </motion.span>
                        </span>
                    </h1>

                    <div className="overflow-hidden mt-6 min-h-[2.5rem]">
                        <motion.div
                            variants={line}
                            custom={3}
                            initial="hidden"
                            animate={anim}
                            className="flex items-center gap-3 text-xs sm:text-sm md:text-base tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.2em]"
                            data-testid="hero-role-cycler"
                        >
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#00f0ff] pulse-dot" />
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={roleIdx}
                                    initial={{ y: 14, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -14, opacity: 0 }}
                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                    className="text-[#f2f2f2]"
                                    data-testid="hero-role"
                                >
                                    {IDENTITY.heroRoles[roleIdx]}
                                    <span className="caret text-[#00f0ff]">_</span>
                                </motion.span>
                            </AnimatePresence>
                        </motion.div>
                    </div>

                    <div className="overflow-hidden mt-8">
                        <motion.div
                            variants={line}
                            custom={4}
                            initial="hidden"
                            animate={anim}
                            className="flex flex-wrap items-center gap-4"
                        >
                            <button
                                onClick={() => scrollToSection("#projects")}
                                data-testid="hero-cta-projects"
                                className="group relative border border-[#00f0ff] bg-[#00f0ff] px-7 py-3.5 text-[11px] tracking-[0.25em] text-[#050505] overflow-hidden"
                            >
                                <span className="relative z-10 group-hover:text-[#00f0ff] transition-colors duration-300">
                                    VIEW PROJECTS →
                                </span>
                                <span className="absolute inset-0 translate-y-full bg-[#050505] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                            </button>
                            <a
                                href="/resume.pdf"
                                target="_blank"
                                rel="noreferrer"
                                data-testid="hero-resume-btn"
                                className="border border-white/25 px-7 py-3.5 text-[11px] tracking-[0.25em] text-[#f2f2f2] hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors duration-300"
                            >
                                DOWNLOAD RESUME ↓
                            </a>
                        </motion.div>
                    </div>
                </motion.div>

                {/* RIGHT — particle portrait */}
                <motion.div
                    style={{ y: portraitY }}
                    className="relative w-[82vw] max-w-[420px] lg:w-[34%] lg:max-w-none aspect-square"
                >
                    <div className="overflow-hidden">
                        <motion.p
                            variants={line}
                            custom={2}
                            initial="hidden"
                            animate={anim}
                            className="text-[10px] tracking-[0.3em] text-[#8a8a8a] mb-3 flex justify-between"
                            data-testid="hero-portrait-label"
                        >
                            <span><span className="text-[#00f0ff]">PARTICLE://</span>PORTRAIT</span>
                            <span className="text-[#00f0ff]">SYS.ONLINE</span>
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={ready ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                    >
                        <ParticlePortrait className="aspect-square w-full" />
                    </motion.div>
                    <div className="overflow-hidden mt-3">
                        <motion.p
                            variants={line}
                            custom={3}
                            initial="hidden"
                            animate={anim}
                            className="text-[10px] tracking-[0.25em] text-[#8a8a8a]"
                        >
                            MOVE YOUR CURSOR THROUGH THE DOTS
                        </motion.p>
                    </div>
                </motion.div>
            </div>

            {/* bottom status strip */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="relative z-10 mt-10 border-t border-white/10"
                data-testid="hero-status-strip"
            >
                <div className="flex items-center justify-between gap-4 px-5 md:px-10 py-4 text-[10px] md:text-[11px] tracking-[0.2em] md:tracking-[0.25em] text-[#8a8a8a]">
                    <span className="flex items-center gap-2 shrink-0">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00f0ff] pulse-dot" />
                        OPEN TO WORK &amp; INTERNSHIPS
                    </span>
                    <span className="hidden xl:inline">CLOUD // AI-ML // SOFTWARE DEVELOPMENT ENGINEER</span>
                    <span className="hidden sm:inline">REMOTE &amp; HYBRID OK</span>
                    <button
                        onClick={() => scrollToSection("#about")}
                        data-testid="hero-scroll-down"
                        className="text-[#00f0ff] hover:translate-y-0.5 transition-transform duration-300"
                    >
                        SCROLL ↓
                    </button>
                </div>
            </motion.div>
        </section>
    );
}
