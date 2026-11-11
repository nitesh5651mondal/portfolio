import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
    const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

    useEffect(() => {
        const fine = window.matchMedia("(pointer: fine)").matches;
        if (!fine) return;
        setEnabled(true);
        document.body.classList.add("cursor-none-desktop");

        const move = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
            const t = e.target;
            setHovering(!!t.closest?.("a, button, [data-cursor='hover']"));
        };
        window.addEventListener("mousemove", move, { passive: true });
        return () => {
            window.removeEventListener("mousemove", move);
            document.body.classList.remove("cursor-none-desktop");
        };
    }, [x, y]);

    if (!enabled) return null;

    return (
        <>
            <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed z-[190] h-2 w-2 rounded-full bg-[#00f0ff]"
                style={{ x, y, translateX: "-50%", translateY: "-50%" }}
            />
            <motion.div
                aria-hidden="true"
                data-testid="custom-cursor"
                className="pointer-events-none fixed z-[189] rounded-full border border-[#00f0ff]"
                style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
                animate={{
                    width: hovering ? 52 : 30,
                    height: hovering ? 52 : 30,
                    opacity: hovering ? 0.9 : 0.45,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
            />
        </>
    );
}
