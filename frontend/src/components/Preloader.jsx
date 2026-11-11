import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion, animate } from "framer-motion";
import "@/App.css";

export default function Preloader({ onDone }) {
    const [count, setCount] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const controls = animate(0, 100, {
            duration: 1.7,
            ease: [0.65, 0, 0.35, 1],
            onUpdate: (v) => setCount(Math.round(v)),
            onComplete: () => {
                setFinished(true);
                setTimeout(onDone, 260);
            },
        });
        return () => controls.stop();
    }, [onDone]);

    return (
        <motion.div
            data-testid="preloader"
            className="fixed inset-0 z-[200] bg-[#050505] flex flex-col justify-between p-6 md:p-10"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
            <div className="flex justify-between text-[10px] md:text-xs tracking-[0.25em] text-[#8a8a8a]">
                <span>NITESH MONDAL</span>
                <span data-testid="preloader-status">
                    {finished ? "READY." : "BOOTING PORTFOLIO_"}
                </span>
            </div>

            <div className="flex items-end justify-between gap-6">
                <div className="overflow-hidden">
                    <motion.p
                        className="font-display uppercase leading-none text-[#f2f2f2] text-2xl md:text-4xl"
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    >
                        Compiling<span className="text-[#00f0ff]">.</span>
                    </motion.p>
                </div>
                <p
                    data-testid="preloader-counter"
                    className="font-display leading-[0.8] text-[26vw] md:text-[13rem] text-[#f2f2f2] tabular-nums"
                >
                    {count}
                    <span className="text-[#00f0ff]">%</span>
                </p>
            </div>

            <div>
                <div className="h-px w-full bg-white/10 relative overflow-hidden">
                    <div
                        className="absolute inset-y-0 left-0 bg-[#00f0ff]"
                        style={{ width: `${count}%` }}
                    />
                </div>
                <div className="flex justify-between mt-3 text-[10px] md:text-xs tracking-[0.25em] text-[#8a8a8a]">
                    <span>PARTICLE ENGINE</span>
                    <span className="text-[#00f0ff]">{count}% / 100%</span>
                    <span>DHANBAD, IN</span>
                </div>
            </div>
        </motion.div>
    );
}
