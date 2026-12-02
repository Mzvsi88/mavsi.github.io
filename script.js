
// =========================================
// MAVSI THE CREATOR — VIDEO COLLECTION
// Bunny Stream video embeds
// =========================================

const videoCategories = {
  filmmaking: [
    "794cf06d-89b7-4345-91cb-39d2305b86cd",
    "5953581d-2b94-49aa-a2b5-84224f93faa1",
    "4ae30ac2-e98d-4ca1-947b-5d0049ede1c4"
  ],

  cinematography: [
    "0d893713-b9f3-4a1a-bbcb-2e9be1324a56",
    "6410c3ed-faa4-4ef9-9055-e5a3840da818",
    "65b78c25-8918-4115-8eef-78ff3e7cd8fe",
    "2adc69b6-6acc-406b-8601-86a1fa6b4e1b"
  ],

  motion: [
    "fee9b2a4-6eb7-4ce8-a363-2e4c98b383b8",
    "842c5834-091a-4b23-bfc3-ee0f01bd82e9",
    "260269d6-9748-439d-ac90-7b71d3274311",
    "a6764674-4d9f-4a7c-9859-43b16c081fe1"
  ]
};

// Bunny Stream library ID
const BUNNY_LIBRARY_ID = "828880";

// Generate video cards
function createVideoCard(videoId, index, category) {
  const card = document.createElement("article");
  card.className = "video-card";

  const frame = document.createElement("div");
  frame.className = "video-frame";

  const iframe = document.createElement("iframe");

  iframe.src =
    `https://player.mediadelivery.net/embed/${BUNNY_LIBRARY_ID}/${videoId}?autoplay=true&muted=true&loop=true&preload=true&responsive=true`;

  iframe.title = `${category} project ${index + 1}`;
  iframe.loading = "lazy";
  iframe.allow =
    "accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;

  frame.appendChild(iframe);

  const info = document.createElement("div");
  info.className = "video-info";

  const heading = document.createElement("h3");
  heading.textContent = `${category} 0${index + 1}`;

  const description = document.createElement("p");
  description.textContent = "Mavsi The Creator";

  info.append(heading, description);
  card.append(frame, info);

  return card;
}

// Render each category
function renderVideos(categoryKey, containerSelector, categoryName) {
  const container = document.querySelector(containerSelector);

  if (!container) return;

  container.innerHTML = "";

  videoCategories[categoryKey].forEach((videoId, index) => {
    container.appendChild(
      createVideoCard(videoId, index, categoryName)
    );
  });
}

// Render all 11 videos
document.addEventListener("DOMContentLoaded", () => {
  renderVideos("filmmaking", '[data-category="filmmaking"]', "Filmmaking");

  renderVideos(
    "cinematography",
    '[data-category="cinematography"]',
    "Cinematography"
  );

  renderVideos("motion", '[data-category="motion"]', "Motion Design");

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("open");

      const isOpen = navigation.classList.contains("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Automatic footer year
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
