const siteLoader = document.getElementById("siteLoader");
const siteHeader = document.getElementById("siteHeader");
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("load", () => {
    if (siteLoader) {
        setTimeout(() => {
            siteLoader.classList.add("is-hidden");
        }, 500);
    }
});

window.addEventListener("scroll", () => {
    if (!siteHeader) return;

    if (window.scrollY > 40) {
        siteHeader.classList.add("is-scrolled");
    } else {
        siteHeader.classList.remove("is-scrolled");
    }
});

if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
        mobileMenuButton.classList.toggle("is-active");
        mobileMenu.classList.toggle("is-open");
    });
}