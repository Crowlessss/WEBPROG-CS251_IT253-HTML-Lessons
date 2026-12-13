const tiles = document.querySelectorAll(".app-tile");
const menu = document.getElementById("functionMenu");
const icons = document.querySelectorAll(".function-icon");
const title = document.getElementById("previewTitle");
const description = document.getElementById("previewDescription");

// desc sa apps
// ibahin mo to pinagawa pa sa ai desc eh
const appText = {
    about: "A quick introduction and a little information about me.",
    hobbies: "Explore the things I enjoy doing.",
    gallery: "A collection of pictures and memories.",
    goals: "Some things I want to achieve in life.",
    favorites: "A few of my favorite things.",
    socials: "Find me around the web."
};

let tileNumber = 0;
let page = "home";
let iconNumber = 0;
let menuFocused = false;

function selectTile(number) {
    tileNumber = (number + tiles.length) % tiles.length;

    tiles.forEach(tile => {
        tile.classList.remove("selected");
    });

    tiles[tileNumber].classList.add("selected");

    const app = tiles[tileNumber].dataset.app;

    title.textContent = tiles[tileNumber].querySelector(".tile-label").textContent;
    description.textContent = appText[app];

    tiles[tileNumber].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
    });

    document.body.classList.add("browsing");
}

function selectMenuIcon(number) {
    iconNumber = (number + icons.length) % icons.length;

    icons.forEach(icon => {
        icon.classList.remove("menu-selected");
    });

    const icon = icons[iconNumber];

    icon.classList.add("menu-selected");
    icon.focus();

    icon.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
    });
}

function showMenu() {
    menu.classList.add("revealed");
    menuFocused = true;
    iconNumber = 0;

    requestAnimationFrame(() => {
        selectMenuIcon(iconNumber);
    });
}

function hideMenu() {
    menu.classList.remove("revealed");
    menuFocused = false;

    icons.forEach(icon => {
        icon.classList.remove("menu-selected");
    });

    tiles[tileNumber].focus();
}

function openApp(app) {
    page = app;

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active-screen");
    });

    const screenId = app === "home" ? "homeScreen" : app + "Screen";
    document.getElementById(screenId).classList.add("active-screen");

    menu.classList.remove("revealed");
    menuFocused = false;

    document.body.classList.toggle("browsing", app === "home");
}

tiles.forEach((tile, number) => {
    tile.addEventListener("mouseenter", () => {
        if (!menuFocused) {
            selectTile(number);
        }
    });

    tile.addEventListener("focus", () => {
        if (!menuFocused) {
            selectTile(number);
        }
    });

    tile.addEventListener("click", () => {
        selectTile(number);
        openApp(tile.dataset.app);
    });
});

// back lang
document.querySelectorAll(".back-button").forEach(button => {
    button.addEventListener("click", () => {
        openApp("home");
        tiles[tileNumber].focus();
    });
});

// menu click
icons.forEach((button, number) => {
    button.addEventListener("click", () => {
        iconNumber = number;
        openApp(button.dataset.target);
    });
});


// pag nasa taas yung mouse
document.addEventListener("mousemove", event => {
    if (event.clientY < 18) {
        menu.classList.add("revealed");
    } else if (event.clientY > 100 && !menuFocused) {
        menu.classList.remove("revealed");
    }
});

// lahat ng controls ng keyboard
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && galleryLightbox && galleryLightbox.classList.contains("gallery-lightbox-open")) {
        galleryLightbox.classList.remove("gallery-lightbox-open");
        return;
    }

    if (page !== "home") {
        if (event.key === "Escape" || event.key === "Backspace") {
            event.preventDefault();
            openApp("home");
            tiles[tileNumber].focus();
        }

        return;
    }

    if (menuFocused) {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            selectMenuIcon(iconNumber + 1);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            selectMenuIcon(iconNumber - 1);
        } else if (event.key === "ArrowDown" || event.key === "Escape") {
            event.preventDefault();
            hideMenu();
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            selectMenuIcon(iconNumber);
        } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            icons[iconNumber].click();
        }

        return;
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        selectTile(tileNumber + 1);
    } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        selectTile(tileNumber - 1);
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        showMenu();
    } else if (event.key === "Enter") {
        event.preventDefault();
        openApp(tiles[tileNumber].dataset.app);
    }
});

// clock
function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    }
}

updateClock();
setInterval(updateClock, 60000);


// gallery
const galleryLightbox = document.createElement("div");
galleryLightbox.className = "gallery-lightbox";
galleryLightbox.setAttribute("aria-label", "Full-screen gallery image");
galleryLightbox.innerHTML = `
    <button class="gallery-lightbox-close" type="button" aria-label="Close image">&times;</button>
    <img class="gallery-lightbox-image" alt="Expanded gallery photo">
`;
document.body.appendChild(galleryLightbox);

const galleryLightboxImage = galleryLightbox.querySelector(".gallery-lightbox-image");
document.querySelectorAll(".gallery-image").forEach(image => {
    image.style.cursor = "pointer";
    image.addEventListener("click", () => {
        galleryLightboxImage.src = image.src;
        galleryLightboxImage.alt = image.alt || "Expanded gallery photo";
        galleryLightbox.classList.add("gallery-lightbox-open");
    });
});

galleryLightbox.addEventListener("click", event => {
    if (event.target === galleryLightbox || event.target.classList.contains("gallery-lightbox-close")) {
        galleryLightbox.classList.remove("gallery-lightbox-open");
    }
});
