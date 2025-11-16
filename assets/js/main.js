// JavaScript für Erika's Fusspflege
// Tabs statt Scrollen: immer nur ein Bereich sichtbar

document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".main-nav a");
    const sections = document.querySelectorAll(".tab-section");

    function showSection(id) {
        // Sections ein-/ausblenden
        sections.forEach(section => {
            if (section.id === id) {
                section.classList.add("active");
            } else {
                section.classList.remove("active");
            }
        });

        // Aktiven Menüpunkt markieren
        navLinks.forEach(link => {
            const targetId = link.getAttribute("href").substring(1); // '#home' -> 'home'
            if (targetId === id) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    }

    // Klicks auf Navigation abfangen
    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault(); // kein Scrollen / kein Sprung
            const targetId = link.getAttribute("href").substring(1);
            showSection(targetId);
        });
    });

    // Initial: Home anzeigen
    showSection("home");
    console.log("Tabs initialisiert");
});
