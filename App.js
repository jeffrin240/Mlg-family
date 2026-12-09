document.addEventListener("DOMContentLoaded", () => {

  // Mobile menu
  const menuButton = document.querySelector(
    ".menu-toggle, .hamburger, [data-menu-toggle]"
  );

  const navigation = document.querySelector(
    ".nav-links, .navigation, [data-navigation]"
  );

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
        history.replaceState(null, "", targetId);
      }
    });
  });

  // Current year
  const yearElement = document.querySelector(
    "#current-year, [data-current-year]"
  );

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Tournament search
  const searchInput = document.querySelector(
    "#tournament-search, [data-tournament-search]"
  );

  const tournamentCards = document.querySelectorAll(
    ".tournament-card, [data-tournament-card]"
  );

  if (searchInput && tournamentCards.length) {
    searchInput.addEventListener("input", () => {
      const searchTerm = searchInput.value.trim().toLowerCase();

      tournamentCards.forEach(card => {
        card.hidden = !card.textContent
          .toLowerCase()
          .includes(searchTerm);
      });
    });
  }

});

