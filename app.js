// Edit these example tournament details when your real schedule is ready.
const tournaments = [
  {
    name: "MLG BATTLE ROYALE",
    mode: "Squad",
    map: "Bermuda",
    entry: "To be announced",
    prize: "To be announced",
    status: "Coming Soon"
  },
  {
    name: "MLG CHAMPIONS CUP",
    mode: "Squad",
    map: "Bermuda",
    entry: "To be announced",
    prize: "To be announced",
    status: "Coming Soon"
  }
];

const tournamentList = document.getElementById("tournament-list");

if (tournamentList) {
  tournamentList.replaceChildren();

  tournaments.forEach((tournament) => {
    const card = document.createElement("article");
    card.className = "tournament-card";

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = `● ${tournament.status}`;

    const title = document.createElement("h3");
    title.textContent = tournament.name;

    card.append(status, title);

    [
      `Mode: ${tournament.mode}`,
      `Map: ${tournament.map}`,
      `Entry: ${tournament.entry}`,
      `Prize: ${tournament.prize}`
    ].forEach((line) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = line;
      card.appendChild(paragraph);
    });

    const link = document.createElement("a");
    link.className = "card-btn";
    link.href = "#contact";
    link.textContent = "REGISTRATION COMING SOON";
    card.appendChild(link);

    tournamentList.appendChild(card);
  });
}

// Mobile navigation menu
const menuButton = document.getElementById("menu-btn");
const navigation = document.getElementById("nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("show");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Automatically update copyright year
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
