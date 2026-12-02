"use strict";

document.querySelectorAll(".nav-item-dropdown").forEach((item) => {
    const label = item.dataset.dropdownLabel;
    const toggle = item.querySelector(".nav-dropdown-toggle");
    const menu = item.querySelector(".nav-dropdown-menu");

    if (!label || !(toggle instanceof HTMLButtonElement) || !(menu instanceof HTMLElement)) {
        throw new Error("Nedostaju elementi potrebni za podmeni navigacije.");
    }

    const setOpen = (isOpen) => {
        item.classList.toggle("is-open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", `${isOpen ? "Zatvori" : "Otvori"} podmeni ${label}`);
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
