import { motion } from "framer-motion";
import { SectionHeading } from "@/components/Marquee";
import { SKILL_GROUPS, MARQUEE_ITEMS } from "@/data/content";

export default function Skills() {
    const strip = (ariaHidden) => (
        <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((w, i) => (
                <span key={`${w}-${i}`} className="flex items-center">
                    <span
                        className={`font-display uppercase text-[12vw] md:text-7xl leading-none px-8 ${
                            i % 2 ? "text-outline" : "text-[#f2f2f2]"
                        }`}
                    >
                        {w}
                    </span>
                    <span className="text-[#00f0ff] text-2xl md:text-4xl">✦</span>
                </span>
            ))}
        </div>
    );

    return (
        <section id="skills" className="py-24 md:py-32" data-testid="skills-section">
            <SectionHeading code="02" sub="WEAPONS OF CHOICE" title="TECHNICAL SKILLS" testid="skills-heading" />

            <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full mt-12 md:mt-16">
                <div className="border-t border-white/10">
                    {SKILL_GROUPS.map((g, gi) => (
                        <motion.div
                            key={g.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: gi * 0.04 }}
                            className="group relative overflow-hidden grid grid-cols-12 gap-4 items-start border-b border-white/10 py-7 md:py-9 px-1 md:px-3"
                            data-testid={`skill-group-${g.code}`}
                        >
                            <span className="absolute inset-0 translate-y-full bg-[#00f0ff] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                            <div className="relative z-10 col-span-12 md:col-span-3 flex items-baseline gap-3">
                                <span className="text-[10px] text-[#00f0ff] tracking-[0.2em] group-hover:text-[#050505] transition-colors duration-300">
                                    {g.code}
                                </span>
                                <span className="text-xs md:text-sm tracking-[0.25em] text-[#8a8a8a] group-hover:text-[#050505] transition-colors duration-300">
                                    {g.label}
                                </span>
                            </div>
                            <div className="relative z-10 col-span-12 md:col-span-9 flex flex-wrap gap-2.5">
                                {g.items.map((item) => (
                                    <span
                                        key={item}
                                        data-testid={`skill-chip-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                        className="border border-white/15 px-4 py-2 text-[11px] md:text-xs tracking-[0.12em] text-[#f2f2f2] group-hover:border-[#050505]/50 group-hover:text-[#050505] hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div
                className="mt-16 overflow-hidden border-y border-white/10 py-6 md:py-8"
                data-testid="skills-marquee"
            >
                <div className="flex w-max animate-marquee">
                    {strip(false)}
                    {strip(true)}
                </div>
            </div>
        </section>
    );
}
