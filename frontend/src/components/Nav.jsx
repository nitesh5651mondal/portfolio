import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, IDENTITY } from "@/data/content";
import { scrollToSection } from "@/lib/scroll";

const LogoMark = () => (
    <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" fill="#050505" />
        <path d="M12 48 V16 L30 48 V16" stroke="#F2F2F2" strokeWidth="6" fill="none" strokeLinecap="square" />
        <path d="M36 48 V16 L44 34 L52 16 V48" stroke="#00F0FF" strokeWidth="6" fill="none" strokeLinecap="square" />
    </svg>
);

export default function Nav({ ready }) {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const lenis = window.__lenis;
        if (!lenis) return;
        if (open) lenis.stop();
        else lenis.start();
    }, [open]);

    const go = (e, href) => {
        e.preventDefault();
        setOpen(false);
        setTimeout(() => scrollToSection(href), open ? 250 : 0);
    };

    return (
        <>
            <motion.header
                className={`fixed inset-x-0 top-0 z-[120] transition-colors duration-500 ${
                    scrolled
                        ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
                        : "bg-transparent border-b border-transparent"
                }`}
                initial={{ y: -80, opacity: 0 }}
                animate={ready ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
                <nav className="flex items-center justify-between px-5 md:px-10 py-4">
                    <a
                        href="#top"
                        data-testid="nav-logo"
                        onClick={(e) => {
                            e.preventDefault();
                            setOpen(false);
                            scrollToSection("#top");
                        }}
                        className="flex items-center gap-3"
                    >
                        <LogoMark />
                        <span className="hidden sm:block text-xs tracking-[0.3em] text-[#f2f2f2]">
                            NITESH.MONDAL
                        </span>
                    </a>

                    <div className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                data-testid={`nav-link-${l.label.toLowerCase()}`}
                                onClick={(e) => go(e, l.href)}
                                className="group text-[11px] tracking-[0.25em] text-[#8a8a8a] hover:text-[#00f0ff] transition-colors duration-300"
                            >
                                <span className="text-[#00f0ff]/70 mr-1">{l.code}/</span>
                                {l.label}
                            </a>
                        ))}
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            data-testid="nav-resume-btn"
                            className="border border-white/20 px-4 py-2 text-[11px] tracking-[0.25em] text-[#f2f2f2] hover:bg-[#00f0ff] hover:text-[#050505] hover:border-[#00f0ff] transition-colors duration-300"
                        >
                            RESUME ↓
                        </a>
                    </div>

                    <button
                        className="md:hidden flex flex-col justify-center items-end gap-1.5 w-9 h-9"
                        onClick={() => setOpen((v) => !v)}
                        data-testid="nav-menu-toggle"
                        aria-label="Toggle menu"
                    >
                        <span
                            className={`h-0.5 w-7 bg-[#f2f2f2] transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`}
                        />
                        <span
                            className={`h-0.5 w-5 bg-[#00f0ff] transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`}
                        />
                    </button>
                </nav>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-xl flex flex-col justify-center px-8"
                        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                        exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                        data-testid="mobile-menu"
                    >
                        <p className="text-[10px] tracking-[0.3em] text-[#8a8a8a] mb-8">
                            /// NAVIGATION
                        </p>
                        <div className="flex flex-col gap-2">
                            {NAV_LINKS.map((l, i) => (
                                <div key={l.href} className="overflow-hidden">
                                    <motion.a
                                        href={l.href}
                                        data-testid={`menu-link-${l.label.toLowerCase()}`}
                                        onClick={(e) => go(e, l.href)}
                                        className="font-display uppercase text-5xl text-[#f2f2f2] active:text-[#00f0ff] flex items-baseline gap-4"
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        transition={{
                                            duration: 0.6,
                                            ease: [0.16, 1, 0.3, 1],
                                            delay: 0.08 + i * 0.06,
                                        }}
                                    >
                                        <span className="text-sm text-[#00f0ff]">{l.code}</span>
                                        {l.label}
                                    </motion.a>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 flex gap-6 text-[11px] tracking-[0.2em] text-[#8a8a8a]">
                            <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" data-testid="menu-github-link" className="hover:text-[#00f0ff] cursor-pointer">GITHUB</a>
                            <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" data-testid="menu-linkedin-link" className="hover:text-[#00f0ff] cursor-pointer">LINKEDIN</a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" data-testid="menu-resume-link" className="text-[#00f0ff] cursor-pointer">RESUME.PDF</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
