
"use strict";

/* =========================================
   MAVSI THE CREATOR
   Portfolio interactions and Bunny Stream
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
   SCROLL REVEALS
   IMPORTANT: INITIALIZE BEFORE RENDERING
========================================= */

let revealObserver = null;

function observeReveals() {
  const revealElements = document.querySelectorAll(
    ".reveal:not(.visible)"
  );

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );
  }

  revealElements.forEach((element) => {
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

window.addEventListener("load", () => {
  window.setTimeout(finishLoader, 500);
}, { once: true });

// Safety fallback
window.setTimeout(finishLoader, 5000);

/* =========================================
   RENDER PROJECT CARDS
========================================= */

const workGrid = document.querySelector("#work-grid");

function renderProjects() {
  if (!workGrid) return;

  workGrid.innerHTML = projects.map((project) => `
    <article class="work-card reveal" data-category="${project.category}">
      <div class="video-frame">
        <span class="video-number">PROJECT ${project.number}</span>

        <div class="video-placeholder">
          <button
            class="play-button"
            type="button"
            aria-label="Play ${project.title}"
            data-video-id="${project.id}"
          >▶</button>
        </div>
      </div>

      <div class="work-meta">
        <h3>${project.title}</h3>
        <span>${project.category === "motion"
          ? "Motion Design"
          : project.category}</span>
      </div>
    </article>
  `).join("");

  observeReveals();
}

renderProjects();

/* =========================================
   BUNNY STREAM VIDEO PLAYER
========================================= */

workGrid?.addEventListener("click", (event) => {
  const button = event.target.closest(".play-button");

  if (!button) return;

  const videoId = button.dataset.videoId;
  const frame = button.closest(".video-frame");

  if (!videoId || !frame) return;

  const iframe = document.createElement("iframe");

  iframe.src =
    `${BUNNY_PLAYER}/${BUNNY_LIBRARY_ID}/${videoId}` +
    "?autoplay=true&preload=true";

  iframe.title = "Mavsi The Creator portfolio video";
  iframe.loading = "lazy";

  iframe.allow =
    "accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;";

  iframe.allowFullscreen = true;
  iframe.setAttribute("frameborder", "0");

  frame.innerHTML = "";
  frame.appendChild(iframe);
});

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
      const shouldShow =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !shouldShow);

      if (shouldShow) {
        card.style.animation = "none";
        void card.offsetWidth;
        card.style.animation = "";
      }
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
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");

  mainNav?.classList.toggle("open", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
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
   INITIAL SCROLL REVEALS
========================================= */

observeReveals();

/* =========================================
   FOOTER YEAR
========================================= */

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   CLOSE MOBILE MENU ON RESIZE
========================================= */

window.addEventListener("resize", () => {
  if (window.innerWidth > 650) {
    closeMenu();
  }
});
