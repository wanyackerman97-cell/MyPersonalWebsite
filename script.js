// 1. Live Clock & Greeting Notification (Rubric: Scripting)
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const dateString = now.toLocaleDateString('en-GB', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const clockElement = document.getElementById("live-clock");
    if (clockElement) {
        clockElement.innerHTML = "Current Time: " + dateString + " | " + timeString;
    }
}

setInterval(updateClock, 1000);
window.onload = function() {
    updateClock();
};

// 2. Accessibility Controls (Rubric: Accessibility)
let currentFontSize = 16;

function changeFontSize(step) {
    currentFontSize += step;
    if (currentFontSize < 12) currentFontSize = 12;
    if (currentFontSize > 24) currentFontSize = 24;
    document.body.style.fontSize = currentFontSize + "px";
}

function toggleContrast() {
    document.body.classList.toggle("high-contrast");
}

function resetAccessibility() {
    currentFontSize = 16;
    document.body.style.fontSize = "16px";
    document.body.classList.remove("high-contrast");
}

// 3. Sitemap Search Filter (Rubric: Navigability)
function searchSite() {
    let input = document.getElementById("siteSearchInput").value.toLowerCase();
    let listItems = document.querySelectorAll("#sitemapList li");

    listItems.forEach(function(item) {
        let text = item.textContent.toLowerCase();
        if (text.includes(input)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}