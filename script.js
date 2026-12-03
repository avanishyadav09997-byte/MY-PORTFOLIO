/* ==========================================
   AVANEESH YADAV - PORTFOLIO
   JavaScript Functionality
========================================== */


/* 1. ENTER PORTFOLIO */

function enterPortfolio() {

    const welcome = document.getElementById("welcome");
    const mainSite = document.getElementById("main-site");

    if (!welcome || !mainSite) {
        return;
    }

    welcome.style.opacity = "0";
    welcome.style.transition = "opacity 0.6s ease";

    setTimeout(() => {

        welcome.classList.add("hidden");

        mainSite.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        initializeAnimations();
        updateActiveNavigation();

    }, 600);

}


/* 2. SCROLL ANIMATIONS */

function initializeAnimations() {

    const elements = document.querySelectorAll(
        ".section, .education-card, .skill-category, " +
        ".project-card, .responsibility-card, " +
        ".achievement-card, .certificate-card, " +
        ".stat-card, .participation-content"
    );

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


/* 3. ACTIVE NAVIGATION */

const navigationLinks = document.querySelectorAll(
    ".navbar nav a"
);

function updateActiveNavigation() {

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 160) {

            currentSection = section.id;

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* 4. NAVIGATION CLICK */

navigationLinks.forEach(link => {

    link.addEventListener("click", function () {

        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* 5. AUTOMATIC COPYRIGHT YEAR */

const copyright = document.getElementById("copyright");

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Avaneesh Yadav. All Rights Reserved.`;

}


/* 6. IMAGE AUTO-FIX
   If a photo does not load, try other common folder names
   (images / Images / Image) and extensions (jpg / jpeg / png / webp)
   and the same name in lowercase. Nothing else on the page changes. */

function buildImageCandidates(originalSrc) {

    const clean = originalSrc.split("?")[0];
    const parts = clean.split("/");
    const file = parts.pop();
    const folder = parts.join("/");

    const dot = file.lastIndexOf(".");
    const name = dot > -1 ? file.slice(0, dot) : file;

    const folders = [folder, "images", "Images", "Image", "image", "img", ""];
    const extensions = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
    const names = [name, name.toLowerCase()];

    const list = [];

    folders.forEach(f => {
        names.forEach(n => {
            extensions.forEach(e => {
                const path = (f ? f + "/" : "") + n + "." + e;
                if (path !== clean && !list.includes(path)) {
                    list.push(path);
                }
            });
        });
    });

    return list;
}

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", function () {

        if (!this._candidates) {
            this._original = this.getAttribute("src");
            this._candidates = buildImageCandidates(this._original);
            this._index = 0;
        }

        if (this._index < this._candidates.length) {
            this.src = this._candidates[this._index++];
            return;
        }

        console.error(
            "Image not found. Please check the file name and folder:",
            this._original
        );

    });

    image.addEventListener("load", function () {

        console.log(
            "Image loaded successfully:",
            this.getAttribute("src")
        );

    });

    /* Image may have already failed before this script ran */
    if (image.complete && image.naturalWidth === 0) {
        image.dispatchEvent(new Event("error"));
    }

});


/* 7. WELCOME CONSOLE MESSAGE */

console.log(
    "Welcome to Avaneesh Yadav's Portfolio!"
);

console.log(
    "Computer Engineering Student | IoT Enthusiast"
);

console.log(
    "Frontend Development | Technology | Innovation"
);


/* 8. INITIAL PAGE CHECK */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Portfolio website loaded successfully.");

});