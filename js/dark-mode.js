const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const tekst = document.getElementById("modus-tekst");

function zetModus(donker) {
    html.classList.toggle("dark", donker);
    if (knop) {
        tekst.textContent = donker ? "Lichte modus" : "Donkere modus";
    }
}

const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}