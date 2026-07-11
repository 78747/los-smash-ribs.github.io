(() => {
  "use strict";

  const ORDER_URL = "https://lossmashribs.order.app.hd.digital/menus";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const menuCategories = [
    {
      id: "smash-burgery",
      name: "Smash Burgery",
      intro: "Wybierz wariant single, double albo triple. Piekielny Smash jest pozycją z podwójnym mięsem.",
      extras: [
        { name: "Smash w zestawie", description: "Frytki klasyczne, sos i napój.", price: "+13 zł" },
        { name: "Wymiana na frytki z batata", price: "+3 zł" },
        { name: "Wymiana na frytki zakręcone", price: "+3 zł" },
        { name: "Jalapeño", price: "+3 zł" },
        { name: "Cebulka prażona", price: "+3 zł" },
        { name: "Dodatkowy sos", price: "+2 zł" },
        { name: "Dodatkowa wołowina", price: "+8 zł" },
        { name: "Dodatkowy ser", price: "+5 zł" },
        { name: "Dodatkowy bekon", price: "+5 zł" }
      ]
    },
    {
      id: "specjaly-losia",
      name: "Specjały Łosia",
      intro: "Lawasze, buła z żebrem i frytki z konkretnymi dodatkami.",
      extras: [
        { name: "Frytki i napój do lawasza", price: "+12 zł" },
        { name: "Frytki, sos i napój do Buły z Żebrem", price: "+13 zł" }
      ]
    },
    {
      id: "zeberka",
      name: "Żeberka",
      intro: "Dwie glazury i dwie gramatury: 450 g albo 700 g.",
      extras: [
        { name: "Wymiana ziemniaka na frytki", price: "+1 zł" },
        { name: "Wymiana ziemniaka na frytki z batata", price: "+3 zł" }
      ]
    },
    { id: "frytki-i-przekaski", name: "Frytki i przekąski", intro: "Frytki oraz przekąski na mniejszy i większy głód." },
    { id: "sosy", name: "Sosy", intro: "Każdy sos kosztuje 4 zł." },
    { id: "napoje", name: "Napoje", intro: "Napoje gazowane, woda, soki i lemoniady." }
  ];

  const menuItems = [
    { name: "Bejbik", category: "smash-burgery", description: "Bułka brioche, wołowina, pikle, ketchup Heinz.", prices: [{ label: "Single", value: "21 zł" }, { label: "Double", value: "29 zł" }, { label: "Triple", value: "37 zł" }] },
    { name: "Klasyczek", category: "smash-burgery", description: "Bułka brioche, wołowina, ser cheddar, pikle, pomidor, sałata lodowa, aioli, sos klasyczny.", prices: [{ label: "Single", value: "27 zł" }, { label: "Double", value: "35 zł" }, { label: "Triple", value: "43 zł" }] },
    { name: "Okhlahoma", category: "smash-burgery", description: "Bułka brioche, wołowina smashowana z cebulą, ser cheddar, pikle, musztarda Heinz.", prices: [{ label: "Single", value: "27 zł" }, { label: "Double", value: "35 zł" }, { label: "Triple", value: "43 zł" }] },
    { name: "Dżalapinio", category: "smash-burgery", description: "Bułka brioche, wołowina, ser cheddar, papryczki jalapeño, pomidor, sałata lodowa, sos słodko-ostre jalapeño.", prices: [{ label: "Single", value: "28 zł" }, { label: "Double", value: "36 zł" }, { label: "Triple", value: "44 zł" }] },
    { name: "Cheeeeese", category: "smash-burgery", description: "Bułka brioche, wołowina, 2x ser cheddar, cebula, pikle, ketchup Heinz, musztarda Heinz.", prices: [{ label: "Single", value: "28 zł" }, { label: "Double", value: "36 zł" }, { label: "Triple", value: "44 zł" }] },
    { name: "Cheeeeese Crunch", category: "smash-burgery", description: "Bułka brioche, wołowina, 2x ser cheddar, cebulka prażona, chrust ziemniaczany, pikle, cebula dymka, sos klasyczny, polewa serowa.", prices: [{ label: "Single", value: "31 zł" }, { label: "Double", value: "39 zł" }, { label: "Triple", value: "47 zł" }] },
    { name: "Smołki Bejkon", category: "smash-burgery", description: "Bułka brioche, wołowina, ser cheddar, bekon, karmelizowana cebula, pomidor, pikle, sałata lodowa, aioli. Do wyboru: domowy BBQ lub domowy chipotle BBQ.", prices: [{ label: "Single", value: "30 zł" }, { label: "Double", value: "38 zł" }, { label: "Triple", value: "46 zł" }] },
    { name: "Nacho Macho", category: "smash-burgery", description: "Bułka brioche, wołowina, ser cheddar, guacamole, Doritosy, pomidor, sałata lodowa, sos serowy.", prices: [{ label: "Single", value: "30 zł" }, { label: "Double", value: "38 zł" }, { label: "Triple", value: "46 zł" }] },
    { name: "Jajco", category: "smash-burgery", description: "Bułka brioche, wołowina, ser cheddar, bekon, jajko, pomidor, sałata lodowa, cebula dymka, sos musztardowo-miodowy.", prices: [{ label: "Single", value: "29 zł" }, { label: "Double", value: "37 zł" }, { label: "Triple", value: "45 zł" }] },
    { name: "Piekielny Smash", category: "smash-burgery", description: "Bułka brioche, 2x wołowina, 2x ser cheddar, pomidor, pikle i przeraźliwie ostry sos Łosia z Carolina Reaper.", price: "39 zł", note: "Tylko dla odważnych" },

    { name: "Smash Lawasz", category: "specjaly-losia", description: "Lawasz, 2x smashowana wołowina, 2x ser cheddar, sałata lodowa, pomidor, pikle, karmelizowana cebula, sos aioli, sos klasyczny.", price: "36 zł" },
    { name: "Luźne Żebro w Lawaszu", category: "specjaly-losia", description: "Lawasz, wolno gotowane żeberko, sałata lodowa, pomidor, pikle, karmelizowana cebula, sos musztardowo-miodowy, chrzan.", price: "38 zł" },
    { name: "Specjał Krzycha", category: "specjaly-losia", description: "Lawasz, 2x smashowana wołowina, frytki z batata, sałata lodowa, pomidor, pikle, karmelizowana cebula, sos słodko-ostre jalapeño.", price: "36 zł" },
    { name: "Buła z Żebrem", category: "specjaly-losia", description: "Bułka brioche, grillowane luzowane żebro, kapusta zasmażana, pikle, pomidor, sos żeberkowy.", price: "38 zł" },
    { name: "Smash Frytki", category: "specjaly-losia", description: "Frytki klasyczne, 2x smashowana wołowina, 2x ser cheddar, sos do wyboru, dymka.", price: "32 zł" },
    { name: "Frytki z Żebrem", category: "specjaly-losia", description: "Frytki klasyczne, grillowane luzowane żebro, sos żeberkowy, dymka.", price: "32 zł" },

    { name: "Klasyczne BBQ", category: "zeberka", description: "Glazura BBQ, ziemniak z ogniska z masłem czosnkowym, grillowana kukurydza, sałatka z pikli, aioli i domowy sos BBQ.", prices: [{ label: "450 g", value: "49 zł" }, { label: "700 g", value: "69 zł" }] },
    { name: "Nasze Polskie", category: "zeberka", description: "Glazura musztardowo-miodowa, ziemniak z ogniska, grillowana kukurydza, kapusta zasmażana, aioli i sos musztardowo-miodowy.", prices: [{ label: "450 g", value: "49 zł" }, { label: "700 g", value: "69 zł" }] },

    { name: "Frytki klasyczne", category: "frytki-i-przekaski", description: "", price: "14 zł" },
    { name: "Frytki z batata", category: "frytki-i-przekaski", description: "", price: "22 zł" },
    { name: "Frytki zakręcone", category: "frytki-i-przekaski", description: "", price: "20 zł" },
    { name: "Doritos z sosem serowym, jalapeño i zieloną cebulką", category: "frytki-i-przekaski", description: "", price: "26 zł" },
    { name: "Stripsy z kurczaka", category: "frytki-i-przekaski", description: "", prices: [{ label: "3 szt.", value: "16 zł" }, { label: "5 szt.", value: "26 zł" }] },
    { name: "Panierowane papryczki jalapeño z serem", category: "frytki-i-przekaski", description: "", prices: [{ label: "3 szt.", value: "18 zł" }, { label: "5 szt.", value: "28 zł" }] },

    { name: "Aioli", category: "sosy", description: "", price: "4 zł" },
    { name: "Sos klasyczny", category: "sosy", description: "", price: "4 zł" },
    { name: "Ketchup Heinz", category: "sosy", description: "", price: "4 zł" },
    { name: "Musztarda Heinz", category: "sosy", description: "", price: "4 zł" },
    { name: "Musztardowo-miodowy", category: "sosy", description: "", price: "4 zł" },
    { name: "Słodko-ostre jalapeño", category: "sosy", description: "", price: "4 zł" },
    { name: "Domowe BBQ", category: "sosy", description: "", price: "4 zł" },
    { name: "Domowe chipotle BBQ", category: "sosy", description: "", price: "4 zł" },
    { name: "Ostra Harissa", category: "sosy", description: "", price: "4 zł" },
    { name: "Bardzo ostra Carolina", category: "sosy", description: "", price: "4 zł" },

    { name: "Pepsi / Pepsi Zero Cukru", category: "napoje", description: "", price: "9 zł" },
    { name: "Mirinda", category: "napoje", description: "", price: "9 zł" },
    { name: "7UP Zero Cukru", category: "napoje", description: "", price: "9 zł" },
    { name: "Lipton Ice Tea", category: "napoje", description: "", price: "9 zł" },
    { name: "Sok Toma", category: "napoje", description: "Jabłko lub pomarańcza.", price: "9 zł" },
    { name: "Woda niegazowana", category: "napoje", description: "", price: "6 zł" },
    { name: "Woda gazowana", category: "napoje", description: "", price: "6 zł" },
    { name: "Lemoniada klasyczna", category: "napoje", description: "", prices: [{ label: "0,33 l", value: "14 zł" }, { label: "1 l", value: "32 zł" }] },
    { name: "Lemoniada mango", category: "napoje", description: "", prices: [{ label: "0,33 l", value: "16 zł" }, { label: "1 l", value: "33 zł" }] }
  ];
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initNavbar();
    initReveal();
    initParallax();
    renderMenu();
    initTilt();
    initMagneticButtons();
    initCursor();
    initMenuFilters();
});

  function initPreloader() {
    const preloader = document.querySelector(".preloader");
    if (!preloader) return;
    window.setTimeout(() => {
      preloader.classList.add("is-hidden");
      window.setTimeout(() => preloader.remove(), 450);
    }, 820);
  }

  function initNavbar() {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector("#navMenu");
    const currentPage = document.body.dataset.page;

    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === currentPage) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });

    const setHeaderState = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });

    if (!toggle || !navMenu) return;

    const closeMenu = () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Otwórz menu");
    };

    toggle.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Zamknij menu" : "Otwórz menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

    elements.forEach((element) => observer.observe(element));
  }

  function initParallax() {
    const targets = document.querySelectorAll("[data-parallax]");
    if (reducedMotion || !targets.length || window.matchMedia("(max-width: 768px)").matches) return;

    let ticking = false;
    const update = () => {
      const scrollY = window.scrollY;
      targets.forEach((target) => {
        const factor = Number(target.dataset.parallax || 0.12);
        target.style.setProperty("--parallax-y", String(scrollY * factor));
      });
      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  function initTilt() {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initMagneticButtons() {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;

    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
      });
      button.addEventListener("pointerleave", () => {
        button.style.transform = "";
      });
    });
  }

  function initCursor() {
    const cursor = document.querySelector(".cursor-dot");
    if (!cursor || window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    window.addEventListener("pointermove", (event) => {
      cursor.classList.add("is-visible");
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    }, { passive: true });

    document.querySelectorAll("a, button, .dish-card").forEach((item) => {
      item.addEventListener("pointerenter", () => cursor.classList.add("is-active"));
      item.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
    });
  }

  function renderMenu() {
    const root = document.querySelector("#menuRoot");
    if (!root) return;

    root.innerHTML = menuCategories.map((category) => {
      const items = menuItems.filter((item) => item.category === category.id);
      return `
        <section class="menu-category reveal" id="${category.id}" data-menu-category="${category.id}">
          <div class="menu-category__head">
            <h2>${escapeHtml(category.name)}</h2>
            <p>${escapeHtml(category.intro)}</p>
          </div>
          <div class="menu-items">
            ${items.map((item) => menuCardTemplate(item)).join("")}
          </div>
          ${menuExtrasTemplate(category.extras)}
        </section>
      `;
    }).join("");

    root.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }

  function menuCardTemplate(item) {
    const prices = item.prices?.length
      ? `<div class="menu-card__prices">${item.prices.map((price) => `
          <span><small>${escapeHtml(price.label)}</small><strong>${escapeHtml(price.value)}</strong></span>
        `).join("")}</div>`
      : `<strong class="menu-card__price">${escapeHtml(item.price)}</strong>`;

    return `
      <article class="menu-card">
        <div class="menu-card__copy">
          <h3>${escapeHtml(item.name)}</h3>
          ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
          ${item.note ? `<span class="menu-card__note">${escapeHtml(item.note)}</span>` : ""}
        </div>
        ${prices}
      </article>
    `;
  }

  function menuExtrasTemplate(extras) {
    if (!extras?.length) return "";
    return `
      <div class="menu-extras">
        ${extras.map((extra) => `
          <div>
            <span>
              <strong>${escapeHtml(extra.name)}</strong>
              ${extra.description ? `<small>${escapeHtml(extra.description)}</small>` : ""}
            </span>
            <em>${escapeHtml(extra.price)}</em>
          </div>
        `).join("")}
      </div>
    `;
  }
  function initMenuFilters() {
    const toolbar = document.querySelector(".menu-toolbar");
    const buttons = Array.from(document.querySelectorAll("[data-menu-filter]"));
    const sections = Array.from(document.querySelectorAll("[data-menu-category]"));
    if (!toolbar || !buttons.length || !sections.length) return;

    let activeFilter = buttons.find((button) => button.classList.contains("is-active"))?.dataset.menuFilter || "all";
    const setActiveButton = (id, force = false) => {
      if (!force && activeFilter === id) return;
      activeFilter = id;
      buttons.forEach((button) => {
        const isActive = button.dataset.menuFilter === id;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-current", isActive ? "true" : "false");
      });
      const active = buttons.find((button) => button.dataset.menuFilter === id);
      if (active) {
        active.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
      }
    };

    const getScrollOffset = () => {
      const nav = document.querySelector(".site-header");
      const toolbarHeight = toolbar.getBoundingClientRect().height;
      const navHeight = nav ? nav.getBoundingClientRect().height : 0;
      return Math.ceil(navHeight + toolbarHeight + 28);
    };

    const scrollToTarget = (target) => {
      const top = target.getBoundingClientRect().top + window.scrollY - getScrollOffset();
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
    };

    buttons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        const filter = button.dataset.menuFilter;
        const target = filter === "all" ? document.querySelector(".menu-layout") : document.getElementById(filter);
        if (!target) return;
        setActiveButton(filter);
        scrollToTarget(target);
      });
    });

    let ticking = false;
    const updateActiveFromScroll = () => {
      ticking = false;
      const offset = getScrollOffset() + 12;
      const firstSection = sections[0];

      if (firstSection && window.scrollY < firstSection.offsetTop - offset - 80) {
        setActiveButton("all");
        return;
      }

      let current = sections[0].dataset.menuCategory;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= offset) {
          current = section.dataset.menuCategory;
        }
      });
      setActiveButton(current);
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveFromScroll);
      }
    }, { passive: true });

    setActiveButton(activeFilter, true);
    updateActiveFromScroll();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();