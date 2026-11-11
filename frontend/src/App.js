import { useEffect, useState, useCallback, Component } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import "@/App.css";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import QuoteBand from "@/components/QuoteBand";
import Contact from "@/components/Contact";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { failed: false };
    }
    static getDerivedStateFromError() {
        return { failed: true };
    }
    render() {
        if (this.state.failed) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-[#050505] text-[#f2f2f2] font-mono text-sm">
                    Something broke. Reload the page.
                </div>
            );
        }
        return this.props.children;
    }
}

function App() {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
        window.__lenis = lenis;
        let rafId = 0;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);

    useEffect(() => {
        const lenis = window.__lenis;
        if (!lenis) return;
        if (ready) {
            lenis.start();
        } else {
            lenis.stop();
        }
    }, [ready]);

    const handleLoaded = useCallback(() => setReady(true), []);

    return (
        <ErrorBoundary>
            <div className="relative min-h-screen bg-[#050505] text-[#f2f2f2] selection:bg-[#00f0ff] selection:text-[#050505]">
                <div className="grain" aria-hidden="true" />
                <Cursor />
                <AnimatePresence>
                    {!ready && <Preloader onDone={handleLoaded} />}
                </AnimatePresence>
                <Nav ready={ready} />
                <main>
                    <Hero ready={ready} />
                    <About />
                    <Skills />
                    <Projects />
                    <Experience />
                    <Certifications />
                    <QuoteBand />
                    <Marquee />
                    <Contact />
                </main>
            </div>
        </ErrorBoundary>
    );
}

export default App;
