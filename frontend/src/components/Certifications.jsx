import { motion } from "framer-motion";
import { SectionHeading } from "@/components/Marquee";
import { CERTIFICATIONS } from "@/data/content";

export default function Certifications() {
    return (
        <section id="certifications" className="py-24 md:py-32" data-testid="certifications-section">
            <SectionHeading code="05" sub="PROOF OF WORK" title="CERTIFICATIONS" testid="certifications-heading" />

            <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full mt-12 md:mt-16">
                <div className="border-t border-white/10">
                    {CERTIFICATIONS.map((c, i) => (
                        <motion.div
                            key={c.id}
                            initial={{ opacity: 0, y: 26 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                            className="group relative flex items-center justify-between gap-4 border-b border-white/10 py-6 md:py-8 px-1 md:px-3 overflow-hidden"
                            data-testid={`cert-row-${c.id}`}
                        >
                            <span className="absolute inset-0 translate-y-full bg-[#00f0ff] group-hover:translate-y-0 transition-transform duration-400 ease-out" />
                            <div className="relative flex items-baseline gap-4 md:gap-8">
                                <span className="text-[11px] text-[#00f0ff] group-hover:text-[#050505] transition-colors duration-300">
                                    C.{String(c.id).padStart(2, "0")}
                                </span>
                                <span className="text-sm md:text-2xl text-[#f2f2f2] md:font-display md:uppercase md:tracking-wide group-hover:text-[#050505] transition-colors duration-300">
                                    {c.name}
                                </span>
                            </div>
                            <span className="relative text-[10px] md:text-xs tracking-[0.2em] text-[#8a8a8a] group-hover:text-[#050505] transition-colors duration-300 text-right shrink-0">
                                {c.issuer}
                            </span>
                        </motion.div>
                    ))}
                </div>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-6 text-[10px] tracking-[0.25em] text-[#8a8a8a]"
                    data-testid="certifications-footnote"
                >
                    (05) VERIFIED CREDENTIALS — ORACLE / GOOGLE CLOUD / MICROSOFT / SHADOWFOX
                </motion.p>
            </div>
        </section>
    );
}
