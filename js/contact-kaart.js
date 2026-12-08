const kaart = L.map("kaart").setView([51.2173, 4.4856], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
    iconUrl: "images/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.2173, 4.4856], { icon: logo, alt: "Sportoase Grote Schijn", title: "Sportoase Grote Schijn" })
    .addTo(kaart)
    .bindPopup("Sportoase Grote Schijn, Ruggeveldlaan 488");