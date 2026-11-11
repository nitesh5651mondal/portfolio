import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Copy, Check, ArrowUp } from "lucide-react";
import { IDENTITY, NAV_LINKS } from "@/data/content";
import { scrollToSection } from "@/lib/scroll";

export default function Contact() {
    const [time, setTime] = useState("");
    const [copied, setCopied] = useState(false);
    const headRef = useRef(null);
    const headInView = useInView(headRef, { once: true, amount: 0.3 });

    useEffect(() => {
        const tick = () =>
            setTime(
                new Intl.DateTimeFormat("en-GB", {
                    timeZone: "Asia/Kolkata",
                    hour12: false,
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                }).format(new Date())
            );
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(IDENTITY.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch (e) {
            /* clipboard unavailable */
        }
    };

    return (
        <footer id="contact" className="relative min-h-screen flex flex-col justify-between pt-28 md:pt-36 overflow-hidden" data-testid="contact-section">
            <div
                aria-hidden="true"
                className="absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full opacity-[0.13] blur-[130px]"
                style={{ background: "#00f0ff" }}
            />

            <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full">
                <p className="text-[11px] tracking-[0.3em] text-[#8a8a8a]" data-testid="contact-eyebrow">
                    <span className="text-[#00f0ff]">06 ///</span> GOT AN IDEA? WANNA SAY HELLO?
                </p>

                <h2 ref={headRef} className="mt-8 font-display uppercase leading-[0.88] text-[17vw] md:text-[10rem] xl:text-[12rem]" data-testid="contact-headline">
                    <span className="block overflow-hidden">
                        <motion.span
                            initial={{ y: "110%" }}
                            animate={headInView ? { y: "0%" } : { y: "110%" }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className="block"
                        >
                            LET'S BUILD
                        </motion.span>
                    </span>
                    <span className="block overflow-hidden">
                        <motion.span
                            initial={{ y: "110%" }}
                            animate={headInView ? { y: "0%" } : { y: "110%" }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                            className="block text-outline-accent"
                        >
                            SOMETHING
                        </motion.span>
                    </span>
                </h2>

                <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-center gap-4 relative z-10">
                    <a
                        href={`mailto:${IDENTITY.email}`}
                        data-testid="contact-email-btn"
                        className="group relative inline-flex items-center gap-4 border border-[#00f0ff] bg-[#00f0ff] px-8 py-5 text-xs md:text-sm tracking-[0.2em] text-[#050505] overflow-hidden w-fit cursor-pointer"
                    >
                        <span className="relative z-10 group-hover:text-[#00f0ff] transition-colors duration-300">
                            {IDENTITY.email} ↗
                        </span>
                        <span className="absolute inset-0 translate-y-full bg-[#050505] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </a>
                    <button
                        onClick={copyEmail}
                        data-testid="contact-copy-email-btn"
                        className="inline-flex w-fit items-center gap-2 border border-white/20 px-5 py-5 text-[11px] tracking-[0.2em] text-[#f2f2f2] hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors duration-300 cursor-pointer"
                    >
                        {copied ? <Check size={16} className="text-[#00f0ff]" /> : <Copy size={16} />}
                        {copied ? "COPIED!" : "COPY"}
                    </button>
                </div>

                <div className="mt-8 grid grid-cols-2 md:flex md:flex-wrap gap-3">
                    {[
                        { label: "LINKEDIN", href: IDENTITY.linkedin, tid: "contact-linkedin-btn" },
                        { label: "GITHUB", href: IDENTITY.github, tid: "contact-github-btn" },
                        { label: `PHONE — ${IDENTITY.phone}`, href: `tel:${IDENTITY.phone.replace(/\s/g, "")}`, tid: "contact-phone-btn" },
                    ].map((b) => (
                        <a
                            key={b.label}
                            href={b.href}
                            target={b.href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            data-testid={b.tid}
                            className="group inline-flex items-center justify-between gap-3 border border-white/20 px-5 py-4 text-[11px] tracking-[0.2em] text-[#f2f2f2] hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors duration-300 relative z-10 cursor-pointer"
                        >
                            {b.label}
                            <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100" />
                        </a>
                    ))}
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        download="Nitesh_Mondal_Resume.pdf"
                        data-testid="contact-resume-btn"
                        className="inline-flex items-center justify-between gap-3 border border-[#00f0ff]/60 bg-[#00f0ff]/10 px-5 py-4 text-[11px] tracking-[0.2em] text-[#00f0ff] hover:bg-[#00f0ff] hover:text-[#050505] transition-colors duration-300 relative z-10 cursor-pointer"
                    >
                        RESUME.PDF ↓
                    </a>
                </div>
            </div>

            {/* bottom bar */}
            <div className="mt-20 border-t border-white/10">
                <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[10px] tracking-[0.25em] text-[#8a8a8a]">
                    <span data-testid="footer-copyright">© 2026 NITESH MONDAL — ALL SYSTEMS NOMINAL</span>
                    <span data-testid="footer-time" className="text-[#00f0ff]">
                        IST — {time}
                    </span>
                    <span>DHANBAD, JHARKHAND, IN</span>
                    <div className="flex items-center gap-5">
                        {NAV_LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                data-testid={`footer-nav-${l.label.toLowerCase()}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(l.href);
                                }}
                                className="hidden lg:inline hover:text-[#00f0ff] transition-colors duration-300"
                            >
                                {l.label}
                            </a>
                        ))}
                        <button
                            onClick={() => scrollToSection("#top")}
                            data-testid="back-to-top-btn"
                            aria-label="Back to top"
                            className="flex h-10 w-10 items-center justify-center border border-white/20 text-[#f2f2f2] hover:bg-[#00f0ff] hover:text-[#050505] hover:border-[#00f0ff] transition-colors duration-300"
                        >
                            <ArrowUp size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
