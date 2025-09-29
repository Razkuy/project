// Project data
const projects = [
  {
    title: "portfolio-drafts",
    description: "A personal portfolio website built with HTML, CSS, and JavaScript featuring a clean, professional design with a monochromatic blue theme.",
    image: "gambar/porto.png",
    tags: ["HTML", "CSS", "JavaScript"],
    links: {
      demo: "https://portofolio-eight-phi-87.vercel.app/",
      github: "https://github.com/RazkaFawwazil23/Portofolio",
    },
  },
  {
    title: "Ecommerce Project",
    description: "Sistem belanja online yang saya design sendiri untuk warga Depok.",
    image: "gambar/project2.png",
    tags: ["HTML", "CSS", "JavaScript"],
    links: {
      demo: "https://projects-razka-fawwazil.vercel.app/",
      github: "https://github.com/RazkaFawwazil23/Projects_Razka-Fawwazil",
    },
  },
  {
    title: "E-Learning Platform",
    description: "Platform pembelajaran online yang interaktif dengan fitur video conference, quiz, dan tracking progress siswa.",
    image: "gambar/Screenshot 2025-09-25 205706.png", // Ganti dengan gambar project Anda
    tags: ["Vue.js", "Firebase", "Tailwind CSS"],
    links: {
      demo: "https://project3-demo.com",
      github: "https://github.com/razkafh/project3",
    },
  },
];

// Function to create project cards
function createProjectCards() {
  const projectsGrid = document.querySelector(".projects-grid");

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card fade-up";

    card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image">
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
                </div>
                <div class="project-links">
                    ${project.links.demo ? `<a href="${project.links.demo}" class="btn" target="_blank">Live Demo</a>` : ""}
                    ${project.links.github ? `<a href="${project.links.github}" class="btn" target="_blank">GitHub</a>` : ""}
                </div>
            </div>
        `;

    projectsGrid.appendChild(card);
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Intersection Observer for fade-in animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

// Observe all elements with fade-up class
document.querySelectorAll(".fade-up").forEach((element) => {
  observer.observe(element);
});

// Mobile menu toggle
const navLinks = document.querySelector(".nav-links");
document.addEventListener("click", (e) => {
  if (e.target.closest(".nav-toggle")) {
    navLinks.classList.toggle("active");
  }
});

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  createProjectCards();
});
