const hamBtn = document.getElementById("hamBtn");

const primaryNav = document.getElementById("primaryNav");

function toggleMenu() {
    const isOpen = primaryNav.classList.toggle("open");
    hamBtn.classList.toggle("open", isOpen);
    hamBtn.setAttribute("aria-expanded", String(isOpen));
    hamBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

hamBtn.setAttribute("aria-controls", primaryNav.id);
hamBtn.setAttribute("aria-expanded", "false");
hamBtn.setAttribute("aria-label", "Open navigation");
hamBtn.onclick = toggleMenu;
