document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const toggleBtn = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (!navbar || !toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("is-open");
            toggleBtn.setAttribute("aria-expanded", "false");
        });
    });

    window.addEventListener("scroll", () => {
        navbar?.classList.toggle("is-scrolled", window.scrollY > 10);
    }, { passive: true });

});

