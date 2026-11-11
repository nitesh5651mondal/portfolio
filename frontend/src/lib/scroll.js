export function scrollToSection(selector) {
    const lenis = window.__lenis;
    if (lenis) {
        lenis.scrollTo(selector, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else {
        document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    }
}
