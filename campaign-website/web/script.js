// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("open");
        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a link
    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Priority cards: show 3 points, reveal the rest on request
document.querySelectorAll(".priority-card ul").forEach(function (list) {
    var items = list.querySelectorAll("li");
    if (items.length <= 3) return;

    for (var i = 3; i < items.length; i++) items[i].classList.add("is-hidden");

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "list-toggle";
    btn.textContent = "Show all " + items.length + " points +";
    btn.addEventListener("click", function () {
        var hidden = list.querySelector("li.is-hidden");
        for (var j = 3; j < items.length; j++) {
            items[j].classList.toggle("is-hidden", !hidden);
        }
        btn.textContent = hidden ? "Show fewer \u2212" : "Show all " + items.length + " points +";
    });
    list.insertAdjacentElement("afterend", btn);
});

// Gallery: "view all" button
var grid = document.getElementById("gallery-grid");
var galleryToggle = document.getElementById("gallery-toggle");
if (grid && galleryToggle) {
    var total = grid.querySelectorAll(".shot").length;
    galleryToggle.addEventListener("click", function () {
        var open = grid.classList.toggle("show-all");
        galleryToggle.textContent = open ? "Show fewer photos" : "View all " + total + " photos";
        galleryToggle.setAttribute("aria-expanded", open);
        if (!open) document.getElementById("gallery").scrollIntoView();
    });
}

// Gallery: full-screen viewer with arrows, keyboard and swipe
(function () {
    var box = document.getElementById("lightbox");
    if (!box || !grid) return;

    var links = Array.prototype.slice.call(grid.querySelectorAll(".shot a"));
    var img = document.getElementById("lb-img");
    var cap = document.getElementById("lb-cap");
    var count = document.getElementById("lb-count");
    var current = 0;

    function visibleLinks() {
        var open = grid.classList.contains("show-all");
        return links.filter(function (a) {
            return open || !a.parentElement.classList.contains("is-extra");
        });
    }

    function show(list, i) {
        current = (i + list.length) % list.length;
        var a = list[current];
        var text = a.parentElement.querySelector("figcaption").textContent.trim();
        img.src = a.getAttribute("href");
        img.alt = text || a.querySelector("img").alt;
        cap.textContent = text;
        count.textContent = (current + 1) + " / " + list.length;
    }

    function openAt(a) {
        var list = visibleLinks();
        box.hidden = false;
        document.body.classList.add("lb-open");
        show(list, list.indexOf(a));
    }

    function close() {
        box.hidden = true;
        document.body.classList.remove("lb-open");
        img.src = "";
    }

    function step(d) {
        var list = visibleLinks();
        show(list, current + d);
    }

    links.forEach(function (a) {
        a.addEventListener("click", function (e) {
            e.preventDefault();
            openAt(a);
        });
    });

    document.getElementById("lb-close").addEventListener("click", close);
    document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
    document.getElementById("lb-next").addEventListener("click", function () { step(1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });

    document.addEventListener("keydown", function (e) {
        if (box.hidden) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
    });

    var startX = null;
    box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        startX = null;
    });
})();
