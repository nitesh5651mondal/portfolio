import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function SectionHeading({ code, title, sub, testid }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.35 });
    return (
        <div ref={ref} className="px-5 md:px-10 max-w-[1600px] mx-auto w-full" data-testid={testid}>
            <div className="overflow-hidden">
                <motion.p
                    initial={{ y: "110%" }}
                    animate={inView ? { y: "0%" } : { y: "110%" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[11px] tracking-[0.3em] text-[#8a8a8a]"
                >
                    <span className="text-[#00f0ff]">{code} ///</span> {sub}
                </motion.p>
            </div>
            <div className="overflow-hidden">
                <motion.h2
                    initial={{ y: "105%" }}
                    animate={inView ? { y: "0%" } : { y: "105%" }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                    className="font-display uppercase text-[13vw] md:text-7xl lg:text-8xl leading-[0.95] mt-3"
                >
                    {title}
                </motion.h2>
            </div>
        </div>
    );
}

export default function Marquee() {
    const items = ["LET'S BUILD", "SOMETHING", "THAT COMPUTES", "AND DELIGHTS"];
    const strip = (ariaHidden) => (
        <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
            {items.map((w, i) => (
                <span key={`${w}-${i}`} className="flex items-center">
                    <span
                        className={`font-display uppercase text-[15vw] md:text-8xl leading-none px-6 ${
                            i % 2 ? "text-outline-accent" : "text-[#f2f2f2]"
                        }`}
                    >
                        {w}
                    </span>
                    <span className="text-[#00f0ff] text-3xl md:text-5xl">///</span>
                </span>
            ))}
        </div>
    );

    return (
        <div
            className="overflow-hidden border-y border-white/10 py-8 md:py-10 bg-[#0c0c0c]"
            data-testid="marquee-section"
        >
            <div className="flex w-max animate-marquee">
                {strip(false)}
                {strip(true)}
            </div>
        </div>
    );
}
