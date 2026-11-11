import { motion } from "framer-motion";
import profileImg from "@/assets/profile.png";
import { SectionHeading } from "@/components/Marquee";
import { IDENTITY, STATS, EDUCATION, ACTIVITIES, LANGUAGES } from "@/data/content";

const rise = {
    hidden: { y: 42, opacity: 0 },
    show: (i = 0) => ({
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 },
    }),
};

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32" data-testid="about-section">
            <SectionHeading code="01" sub="WHO I AM" title="ABOUT ME" testid="about-heading" />

            <div className="px-5 md:px-10 max-w-[1600px] mx-auto w-full mt-12 md:mt-16 grid grid-cols-12 gap-6">
                {/* portrait + meta */}
                <div className="col-span-12 lg:col-span-4" data-testid="about-portrait-card">
                    <motion.div
                        variants={rise}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="relative border border-white/10 bg-[#0c0c0c] p-6"
                    >
                        <div className="img-frame overflow-hidden relative">
                            <img
                                src={profileImg}
                                alt="Nitesh Mondal"
                                loading="lazy"
                                data-testid="about-portrait-img"
                                className="w-full aspect-square object-cover"
                            />
                            <span className="absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-[#00f0ff]" />
                            <span className="absolute right-2 bottom-2 h-4 w-4 border-b-2 border-r-2 border-[#00f0ff]" />
                        </div>
                        <div className="mt-5 flex items-center justify-between text-[10px] tracking-[0.25em] text-[#8a8a8a]">
                            <span>NITESH_MONDAL.RAW</span>
                            <span className="text-[#00f0ff]">EST. 2007</span>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={rise}
                        custom={1}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="mt-6 border border-white/10 bg-[#0c0c0c] p-6 text-xs leading-6 text-[#8a8a8a]"
                        data-testid="about-education"
                    >
                        <p className="text-[#00f0ff] tracking-[0.25em] mb-3">EDUCATION</p>
                        <a
                            href={EDUCATION.url}
                            target="_blank"
                            rel="noreferrer"
                            data-testid="about-education-link"
                            className="text-[#f2f2f2] text-sm leading-5 underline decoration-[#00f0ff] underline-offset-4 hover:text-[#00f0ff] transition-colors duration-300"
                        >
                            {EDUCATION.school}
                        </a>
                        <p className="mt-1">{EDUCATION.degree}</p>
                        <p className="mt-2 text-[#00f0ff]">{EDUCATION.period}</p>
                        <p className="mt-5 text-[#00f0ff] tracking-[0.25em] mb-3">LANGUAGES</p>
                        <div className="flex gap-2">
                            {LANGUAGES.map((l) => (
                                <span
                                    key={l}
                                    data-testid={`about-language-${l.toLowerCase()}`}
                                    className="border border-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-[#f2f2f2]"
                                >
                                    {l}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* bio + terminal */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                    <motion.p
                        variants={rise}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-lg md:text-2xl leading-relaxed text-[#f2f2f2] font-light"
                        data-testid="about-summary"
                    >
                        I build at the intersection of{" "}
                        <span className="text-[#00f0ff]">cloud infrastructure</span>,{" "}
                        <span className="text-[#00f0ff]">machine learning</span> and{" "}
                        <span className="text-[#00f0ff]">clean software</span> — turning raw ideas into
                        AI-powered applications, predictive models and full-stack products that solve
                        real-world problems.
                    </motion.p>

                    <motion.p
                        variants={rise}
                        custom={1}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="text-sm md:text-base leading-7 text-[#8a8a8a]"
                        data-testid="about-summary-long"
                    >
                        {IDENTITY.summary} Currently pursuing B.Tech in Computer Science & Engineering
                        at Siksha 'O' Anusandhan (ITER), Bhubaneswar. {IDENTITY.objective}
                    </motion.p>

                    {/* terminal */}
                    <motion.div
                        variants={rise}
                        custom={2}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="border border-white/10 bg-[#0c0c0c]"
                        data-testid="about-terminal"
                    >
                        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                            <span className="ml-3 text-[10px] tracking-[0.25em] text-[#8a8a8a]">
                                nitesh@portfolio:~
                            </span>
                        </div>
                        <div className="p-5 md:p-6 text-xs md:text-sm leading-7">
                            <p>
                                <span className="text-[#00f0ff]">$</span> whoami
                            </p>
                            <p className="text-[#8a8a8a]">
                                cs_undergrad — cloud &amp; ai/ml — problem solver
                            </p>
                            <p className="mt-2">
                                <span className="text-[#00f0ff]">$</span> cat activities.log
                            </p>
                            {ACTIVITIES.map((a) => (
                                <p key={a} className="text-[#8a8a8a]" data-testid="about-activity-line">
                                    <span className="text-[#00f0ff]">[+]</span> {a}
                                </p>
                            ))}
                            <p className="mt-2">
                                <span className="text-[#00f0ff]">$</span> status
                            </p>
                            <p>
                                OPEN_TO_WORK — INTERNSHIPS &amp; ENTRY LEVEL
                                <span className="caret text-[#00f0ff]">█</span>
                            </p>
                        </div>
                    </motion.div>

                    {/* stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {STATS.map((s, i) => (
                            <motion.div
                                key={s.label}
                                variants={rise}
                                custom={i}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.3 }}
                                className="border border-white/10 bg-[#0c0c0c] p-5 hover:border-[#00f0ff]/60 transition-colors duration-300"
                                data-testid={s.testid}
                            >
                                <p className="font-display text-4xl md:text-5xl text-[#f2f2f2]">
                                    {s.value}
                                </p>
                                <p className="mt-2 text-[10px] tracking-[0.2em] text-[#8a8a8a]">
                                    {s.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
