
"use strict";

/* =========================================
   MAVSI THE CREATOR
   Portfolio JavaScript
   Bunny Stream — Autoplay Muted
========================================= */

const BUNNY_LIBRARY_ID = "828880";
const BUNNY_PLAYER = "https://player.mediadelivery.net/embed";

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    id: "794cf06d-89b7-4345-91cb-39d2305b86cd",
    category: "filmmaking",
    title: "Filmmaking — 01",
    number: "01"
  },
  {
    id: "5953581d-2b94-49aa-a2b5-84224f93faa1",
    category: "filmmaking",
    title: "Filmmaking — 02",
    number: "02"
  },
  {
    id: "4ae30ac2-e98d-4ca1-947b-5d0049ede1c4",
    category: "filmmaking",
    title: "Filmmaking — 03",
    number: "03"
  },
  {
    id: "0d893713-b9f3-4a1a-bbcb-2e9be1324a56",
    category: "cinematography",
    title: "Cinematography — 01",
    number: "04"
  },
  {
    id: "6410c3ed-faa4-4ef9-9055-e5a3840da818",
    category: "cinematography",
    title: "Cinematography — 02",
    number: "05"
  },
  {
    id: "65b78c25-8918-4115-8eef-78ff3e7cd8fe",
    category: "cinematography",
    title: "Cinematography — 03",
    number: "06"
  },
  {
    id: "2adc69b6-6acc-406b-8601-86a1fa6b4e1b",
    category: "cinematography",
    title: "Cinematography — 04",
    number: "07"
  },
  {
    id: "fee9b2a4-6eb7-4ce8-a363-2e4c98b383b8",
    category: "motion",
    title: "Motion Design — 01",
    number: "08"
  },
  {
    id: "842c5834-091a-4b23-bfc3-ee0f01bd82e9",
    category: "motion",
    title: "Motion Design — 02",
    number: "09"
  },
  {
    id: "260269d6-9748-439d-ac90-7b71d3274311",
    category: "motion",
    title: "Motion Design — 03",
    number: "10"
  },
  {
    id: "a6764674-4d9f-4a7c-9859-43b16c081fe1",
    category: "motion",
    title: "Motion Design — 04",
    number: "11"
  }
];

/* =========================================
   SCROLL REVEAL
========================================= */

let revealObserver = null;

function observeReveals() {
  const elements = document.querySelectorAll(
    ".reveal:not(.visible)"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("visible");
    });
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );
  }

  elements.forEach((element) => {
    revealObserver.observe(element);
  });
}

/* =========================================
   PAGE LOADER
========================================= */

let loaderFinished = false;

function finishLoader() {
  if (loaderFinished) return;

  loaderFinished = true;

  document.body.classList.remove("loading");

  const loader = document.querySelector(".page-loader");

  if (loader) {
    loader.classList.add("done");
  }
}

window.addEventListener(
  "load",
  () => {
    setTimeout(finishLoader, 500);
  },
  { once: true }
);

// Backup in case the page load event is delayed.
setTimeout(finishLoader, 5000);

/* =========================================
   BUNNY STREAM PLAYER
========================================= */

function createBunnyPlayer(videoId) {
  const iframe = document.createElement("iframe");

  iframe.src =
    `${BUNNY_PLAYER}/${BUNNY_LIBRARY_ID}/${videoId}` +
    "?autoplay=true&muted=true&loop=true&preload=true";

  iframe.title = "Mavsi The Creator portfolio video";

  iframe.loading = "lazy";

  iframe.allow =
    "autoplay; fullscreen; picture-in-picture; encrypted-media";

  iframe.allowFullscreen = true;

  iframe.setAttribute("frameborder", "0");

  return iframe;
}

/* =========================================
   RENDER PROJECTS
========================================= */

const workGrid = document.querySelector("#work-grid");

function renderProjects() {
  if (!workGrid) return;

  workGrid.innerHTML = projects.map((project) => `
    <article
      class="work-card reveal"
      data-category="${project.category}"
    >
      <div class="video-frame">
        <span class="video-number">
          PROJECT ${project.number}
        </span>

        <div class="video-placeholder">
          <span class="video-loading">Loading video...</span>
        </div>
      </div>

      <div class="work-meta">
        <h3>${project.title}</h3>
        <span>
          ${project.category === "motion"
            ? "Motion Design"
            : project.category}
        </span>
      </div>
    </article>
  `).join("");

  observeReveals();

  loadPortfolioVideos();
}

/* =========================================
   AUTOPLAY ALL 11 VIDEOS
========================================= */

function loadPortfolioVideos() {
  const videoFrames = document.querySelectorAll(
    ".work-card .video-frame"
  );

  videoFrames.forEach((frame, index) => {
    if (frame.dataset.loaded === "true") return;

    const project = projects[index];

    if (!project) return;

    frame.dataset.loaded = "true";

    const iframe = createBunnyPlayer(project.id);

    frame.appendChild(iframe);
  });
}

renderProjects();

/* =========================================
   CATEGORY FILTERS
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    document.querySelectorAll(".work-card").forEach((card) => {
      const visible =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !visible);
    });

    observeReveals();
  });
});

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
  menuToggle?.classList.remove("open");
  mainNav?.classList.remove("open");

  menuToggle?.setAttribute("aria-expanded", "false");

  menuToggle?.setAttribute(
    "aria-label",
    "Open navigation"
  );
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");

  mainNav?.classList.toggle("open", isOpen);

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll(
  "main section[id]"
);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") ===
              `#${entry.target.id}`
          );
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    navObserver.observe(section);
  });
}

/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   CLOSE MENU ON RESIZE
========================================= */

window.addEventListener("resize", () => {
  if (window.innerWidth > 650) {
    closeMenu();
  }
});

/* =========================================
   INITIALIZE REVEALS
========================================= */

observeReveals();
