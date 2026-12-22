
// =====================================
// LIGHTBOX
// =====================================

let galleryImages = document.querySelectorAll(".gallery-section img");
let lightbox = document.querySelector("#lightbox");
let lightboxImg = document.querySelector("#lightbox-img");
let closeBtn = document.querySelector(".lightbox-close");

let lastFocusedImage = null;

// Otwieranie zdjęcia
function openLightbox(img) {
    lastFocusedImage = img;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeBtn.focus();
}

// Zamykanie zdjęcia
function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    lightboxImg.src = "";

    document.body.style.overflow = "";

    if (lastFocusedImage) {
        lastFocusedImage.focus();
    }
}

// Obsługa zdjęć galerii
galleryImages.forEach(function(img) {

    // Kliknięcie myszką
    img.addEventListener("click", function() {
        openLightbox(img);
    });

    // Obsługa klawiatury
    img.addEventListener("keydown", function(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(img);
        }
    });

});

// Przycisk zamykania
closeBtn.addEventListener("click", closeLightbox);

// Kliknięcie poza zdjęciem
lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Obsługa klawiatury w Lightboxie
lightbox.addEventListener("keydown", function(event) {

    // Zamykanie klawiszem Escape
    if (event.key === "Escape") {
        closeLightbox();
    }

    // Zatrzymanie fokusu wewnątrz Lightboxa
    if (event.key === "Tab") {
        event.preventDefault();
        closeBtn.focus();
    }

});


// =====================================
// MOBILE NAVIGATION
// =====================================

let menuToggle = document.querySelector(".menu-toggle");
let mobileMenu = document.querySelector(".nav-links-small");
let mobileLinks = document.querySelectorAll(".nav-links-small a");

// Otwieranie i zamykanie menu
menuToggle.addEventListener("click", function() {

    mobileMenu.classList.toggle("active");

    let isOpen = mobileMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Zamknij menu" : "Otwórz menu"
    );

});

// Zamykanie menu po kliknięciu linku
mobileLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        mobileMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Otwórz menu");

    });

});

// Zamykanie menu po kliknięciu poza nim
document.addEventListener("click", function(event) {

    let clickedInsideMenu = mobileMenu.contains(event.target);
    let clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        mobileMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Otwórz menu");

    }

});

// Zamykanie menu klawiszem Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        mobileMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Otwórz menu");

    }

});
