"use strict";

document.querySelectorAll(".nav-item-occasions").forEach((item) => {
    const toggle = item.querySelector(".occasion-nav-toggle");
    const menu = item.querySelector(".occasion-nav-menu");

    if (!(toggle instanceof HTMLButtonElement) || !(menu instanceof HTMLElement)) {
        throw new Error("Nedostaju elementi potrebni za podmeni Prilike.");
    }

    const setOpen = (isOpen) => {
        item.classList.toggle("is-open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Zatvori podmeni Prilike" : "Otvori podmeni Prilike");
    };

    toggle.addEventListener("click", () => {
        setOpen(!item.classList.contains("is-open"));
    });

    item.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && window.matchMedia("(max-width: 991.98px)").matches) {
            setOpen(false);
            toggle.focus();
        }
    });

    menu.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            setOpen(false);
        }
    });

    document.addEventListener("click", (event) => {
        if (!item.contains(event.target)) {
            setOpen(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.matchMedia("(min-width: 992px)").matches) {
            setOpen(false);
        }
    });
});
