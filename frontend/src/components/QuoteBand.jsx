import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { QUOTE } from "@/data/content";

export default function QuoteBand() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });

    return (
        <section ref={ref} className="py-24 md:py-36 px-5 md:px-10 overflow-hidden" data-testid="quote-band">
            <div className="max-w-[1600px] mx-auto w-full">
                <div className="overflow-hidden">
                    <motion.p
                        initial={{ y: "110%" }}
                        animate={inView ? { y: "0%" } : { y: "110%" }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[11px] tracking-[0.3em] text-[#8a8a8a]"
                    >
                        <span className="text-[#00f0ff]">///</span> HOUSE PHILOSOPHY
                    </motion.p>
                </div>

                <div className="overflow-hidden mt-6">
                    <motion.blockquote
                        initial={{ y: "105%" }}
                        animate={inView ? { y: "0%" } : { y: "105%" }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-[#f2f2f2]"
                        data-testid="quote-text"
                    >
                        "Maan lo toh <span className="text-[#00f0ff]">sab theek</span>
                        <br className="hidden md:block" /> Warna{" "}
                        <span className="text-outline">Sab Karab</span> "
                    </motion.blockquote>
                </div>

                <div className="overflow-hidden mt-6">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-[11px] tracking-[0.3em] text-[#8a8a8a]"
                        data-testid="quote-author"
                    >
                        — {QUOTE.author}
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
