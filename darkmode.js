const darkToggle = document.getElementById("darkmode-toggle");

darkToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark", darkToggle.checked);
    localStorage.setItem("darkmode", darkToggle.checked ? "on" : "off");
});

window.addEventListener("DOMContentLoaded", () => {
    const mode = localStorage.getItem("darkmode");
    if (mode === "on") {
        darkToggle.checked = true;
        document.body.classList.add("dark");
    }
});
const fadeElements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle) {
    menuToggle.addEventListener("change", () => {
        nav.classList.toggle("open", menuToggle.checked);
    });
}
