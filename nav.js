(function () {
  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  const navItems = [
    { href: "index.html", label: "Startseite", icon: "" },
    { href: "about.html", label: "Über uns", icon: "" },
    { href: "fleet.html", label: "Flotte & Liveries", icon: "" },
    { href: "radar.html", label: "Live Radar", icon: "" },
    { href: "join.html", label: "Join", icon: "" }
  ];

  const dropdownItems = [
    { href: "crew.html", label: "Crew Area", icon: "fa-solid fa-users-gear", external: false },
    { href: "https://newsky.app/airline/ehz/info", label: "NewSky", icon: "fa-solid fa-plane", external: true },
    { href: "https://discord.gg/ZUcU548fGs", label: "Discord", icon: "fa-brands fa-discord", external: true }
  ];

  const style = document.createElement("style");
  style.textContent = `
    .navbar {
      background: rgba(8, 17, 35, 0.95);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(197, 155, 39, 0.3);
      position: sticky;
      top: 0;
      z-index: 1000;
      padding: 0.75rem 1.5rem;
    }
    .nav-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    .nav-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: #f8fafc;
      font-weight: 700;
      font-size: 1.1rem;
    }
    .nav-logo img {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid #c59b27;
      object-fit: cover;
    }
    .nav-links {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 15px;
      margin: 0;
      padding: 0;
    }
    .nav-links a {
      color: #94a3b8;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.95rem;
      padding: 6px 12px;
      border-radius: 6px;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .nav-links > li > a:hover,
    .nav-links > li > a.active {
      color: #c59b27;
      background: rgba(197, 155, 39, 0.1);
    }
    .nav-dropdown {
      position: relative;
    }
    .nav-dropdown-btn {
      background: transparent;
      color: #94a3b8;
      border: none;
      font-family: inherit;
      font-weight: 600;
      font-size: 0.95rem;
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: all 0.2s ease;
    }
    .nav-dropdown-btn:hover,
    .nav-dropdown.open .nav-dropdown-btn {
      color: #c59b27;
      background: rgba(197, 155, 39, 0.1);
    }
    .nav-dropdown-btn .fa-chevron-down {
      font-size: 0.75rem;
      transition: transform 0.2s ease;
    }
    .nav-dropdown.open .nav-dropdown-btn .fa-chevron-down {
      transform: rotate(180deg);
    }
    .nav-dropdown-menu {
      display: none;
      position: absolute;
      right: 0;
      top: calc(100% + 8px);
      min-width: 210px;
      background: #050b18;
      border: 1px solid rgba(197, 155, 39, 0.3);
      border-radius: 10px;
      padding: 6px;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.7);
      z-index: 1100;
    }
    .nav-dropdown.open .nav-dropdown-menu {
      display: block;
    }
    .nav-dropdown-menu a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 6px;
      color: #f8fafc;
      font-size: 0.9rem;
      width: 100%;
    }
    .nav-dropdown-menu a i {
      color: #c59b27;
      width: 16px;
      text-align: center;
    }
    .nav-dropdown-menu a:hover,
    .nav-dropdown-menu a.active {
      background: rgba(197, 155, 39, 0.14);
      color: #c59b27;
    }
    @media (hover: hover) {
      .nav-dropdown:hover .nav-dropdown-menu {
        display: block;
      }
      .nav-dropdown:hover .nav-dropdown-btn .fa-chevron-down {
        transform: rotate(180deg);
      }
    }
    @media (max-width: 768px) {
      .nav-container {
        flex-direction: column;
        gap: 10px;
      }
      .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }
      .nav-links a,
      .nav-dropdown-btn {
        font-size: 0.85rem;
        padding: 4px 8px;
      }
    }
  `;
  document.head.appendChild(style);

  const linksHtml = navItems
    .map((item) => {
      const isActive = item.href.toLowerCase() === currentPage ? ' class="active"' : "";
      return `<li><a href="${item.href}"${isActive}>${item.label}</a></li>`;
    })
    .join("");

  const dropdownHtml = dropdownItems
    .map((item) => {
      const isActive = !item.external && item.href.toLowerCase() === currentPage ? " active" : "";
      const targetAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${item.href}" class="${isActive.trim()}"${targetAttrs} role="menuitem"><i class="${item.icon}"></i><span>${item.label}</span></a>`;
    })
    .join("");

  const nav = document.createElement("nav");
  nav.className = "navbar";
  nav.innerHTML = `
    <div class="nav-container">
      <a href="index.html" class="nav-logo">
        <img src="ChatGPT Image 17. Sept. 2026, 14_11_25.png" alt="EHZ Logo">
        <span>European Horizons</span>
      </a>
      <ul class="nav-links">
        ${linksHtml}
        <li class="nav-dropdown" id="ehzOpsNavDropdown">
          <button type="button" class="nav-dropdown-btn" aria-expanded="false" aria-haspopup="true">
            <span>Flight Operations</span>
            <i class="fa-solid fa-chevron-down"></i>
          </button>
          <div class="nav-dropdown-menu" role="menu">
            ${dropdownHtml}
          </div>
        </li>
      </ul>
    </div>
  `;

  const placeholder = document.getElementById("ehz-navbar");
  if (placeholder) {
    placeholder.replaceWith(nav);
  } else {
    document.body.prepend(nav);
  }

  const dropdown = document.getElementById("ehzOpsNavDropdown");
  const button = dropdown.querySelector(".nav-dropdown-btn");

  button.addEventListener("click", function (event) {
    event.stopPropagation();
    const isOpen = dropdown.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      dropdown.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
})();
