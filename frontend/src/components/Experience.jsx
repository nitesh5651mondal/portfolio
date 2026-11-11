import { motion } from "framer-motion";
import { SectionHeading } from "@/components/Marquee";
import { INTERNSHIP } from "@/data/content";

export default function Experience() {
    return (
        <section id="experience" className="py-24 md:py-32" data-testid="experience-section">
            <SectionHeading code="04" sub="FIELD LOG" title="EXPERIENCE" testid="experience-heading" />

            <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full mt-12 md:mt-16 grid grid-cols-12 gap-6">
                {/* terminal */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="col-span-12 lg:col-span-8 border border-white/10 bg-[#0c0c0c]"
                    data-testid="experience-terminal"
                >
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                        <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                        </div>
                        <span className="text-[10px] tracking-[0.25em] text-[#8a8a8a]">
                            experience.sh — shadowfox
                        </span>
                        <span className="text-[10px] text-[#00f0ff]">REC ●</span>
                    </div>

                    <div className="p-5 md:p-8 text-xs md:text-sm leading-7">
                        <p data-testid="experience-cmd">
                            <span className="text-[#00f0ff]">$</span> cat internship.log
                        </p>
                        <div className="mt-4 flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
                            <p className="font-display uppercase text-2xl md:text-4xl text-[#f2f2f2]">
                                {INTERNSHIP.role} <span className="text-outline-accent">@ {INTERNSHIP.company}</span>
                            </p>
                            <p className="text-[11px] tracking-[0.2em] text-[#00f0ff]" data-testid="experience-period">
                                [{INTERNSHIP.period}]
                            </p>
                        </div>
                        <div className="mt-5 space-y-2.5">
                            {INTERNSHIP.bullets.map((b, i) => (
                                <p
                                    key={b}
                                    className="text-[#b5b5b5] flex gap-3"
                                    data-testid={`experience-bullet-${i + 1}`}
                                >
                                    <span className="text-[#00f0ff] shrink-0">[{String(i + 1).padStart(2, "0")}]</span>
                                    {b}
                                </p>
                            ))}
                        </div>
                        <p className="mt-6">
                            <span className="text-[#00f0ff]">$</span> git log --contributions
                            <span className="caret text-[#00f0ff]">█</span>
                        </p>
                        <p className="text-[#8a8a8a]">
                            python · scikit-learn · predictive-analytics · image-classification · git
                        </p>
                    </div>
                </motion.div>

                {/* side panel */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="border border-white/10 bg-[#0c0c0c] p-6 md:p-8"
                        data-testid="experience-status-card"
                    >
                        <p className="text-[10px] tracking-[0.25em] text-[#8a8a8a]">AVAILABILITY</p>
                        <p className="mt-4 font-display uppercase text-3xl md:text-4xl leading-none text-[#f2f2f2]">
                            OPEN TO
                            <br />
                            <span className="text-[#00f0ff]">OPPORTUNITIES</span>
                        </p>
                        <div className="mt-6 space-y-2 text-xs text-[#8a8a8a]">
                            <p className="flex justify-between" data-testid="status-internship-row">
                                <span>INTERNSHIPS</span>
                                <span className="text-[#00f0ff]">● ACTIVE</span>
                            </p>
                            <p className="flex justify-between" data-testid="status-work-row">
                                <span>WORK (JOB)</span>
                                <span className="text-[#00f0ff]">● ACTIVE</span>
                            </p>
                            <p className="flex justify-between" data-testid="status-role-row">
                                <span>CLOUD / AI-ML / SOFTWARE DEVELOPMENT ENGINEER</span>
                                <span className="text-[#00f0ff]">● READY</span>
                            </p>
                            <p className="flex justify-between" data-testid="status-mode-row">
                                <span>MODE</span>
                                <span>HYBRID + REMOTE</span>
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
                        className="border border-white/10 bg-[#0c0c0c] p-6 md:p-8 flex-1 flex flex-col justify-between"
                        data-testid="experience-objective-card"
                    >
                        <p className="text-[10px] tracking-[0.25em] text-[#8a8a8a]">CAREER OBJECTIVE</p>
                        <p className="mt-4 text-sm leading-6 text-[#b5b5b5]">
                            Leverage cloud &amp; ML skills, continuously learn emerging technologies and
                            contribute to innovative, real-world solutions.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
