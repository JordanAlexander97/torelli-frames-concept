const rideData = {
  road: {
    kicker: "Road",
    title: "Classic lugged or modern TIG steel.",
    copy:
      "Delirio, Nitro Express, Spettro, and Il 30 give road riders a quick way to compare construction, tubing, and budget before the consultation.",
    href: "https://torelli.com/style/road/",
    label: "View current road frames",
  },
  adventure: {
    kicker: "Adventure",
    title: "Disc-ready steel for gravel and travel.",
    copy:
      "Strade Bianche pairs oversized Columbus Zona tubing with modular dropouts, disc brakes, and rack or fender options for mixed-surface riding.",
    href: "https://torelli.com/shop/strade-bianch/",
    label: "View Strade Bianche details",
  },
  track: {
    kicker: "Track",
    title: "Purpose-built pista frames stay easy to find.",
    copy:
      "Track riders should land directly on the Pista path, with Corsa Pista pricing, sizing, and paint choices close at hand.",
    href: "https://torelli.com/style/pista-track/",
    label: "View current track frames",
  },
  paint: {
    kicker: "Paint",
    title: "Finish choices are part of the frame choice.",
    copy:
      "Standard colors, panels, fades, chrome, black nickel, and decal placement can move from scattered pages into one appointment-ready path.",
    href: "https://torelli.com/paint-on-order/",
    label: "View paint-on-order options",
  },
};

const tabs = document.querySelectorAll(".ride-tab");
const kicker = document.querySelector("#ride-kicker");
const title = document.querySelector("#ride-title");
const copy = document.querySelector("#ride-copy");
const link = document.querySelector("#ride-link");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const data = rideData[tab.dataset.ride];
    if (!data) return;

    tabs.forEach((item) => {
      item.classList.toggle("is-active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });

    kicker.textContent = data.kicker;
    title.textContent = data.title;
    copy.textContent = data.copy;
    link.href = data.href;
    link.textContent = data.label;
  });
});
