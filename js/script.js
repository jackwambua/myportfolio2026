/* =========================
   FADE IN ANIMATION
========================= */
const faders = document.querySelectorAll(".fade-in");

faders.forEach((fader) => {
  fader.classList.add("hidden");
});

const appearOptions = {
  threshold: 0.2,
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});

/* =========================
   TOGGLE DARK MODE
========================= */
const toggleBtn = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

//Restore saved preference
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

//Toggle and Save Preference
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark-mode") ? "dark" : "light",
    );
  });
}
/* =========================
   SMOOTH SCROLL
========================= */
document.querySelectorAll("a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href.startsWith("#") && href.length > 1) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});
/* =========================
   INTERACTIVE HERO TYPING EFFECT
========================= */
const texts = [
  "Web Designer",
  "Frontend Developer",
  "Responsive Websites",
  "Portfolio Websites",
  "Business Websites",
  "Landing Pages",
  "Web Redesigns",
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
  if (!typingElement) return;
  const currentText = texts[textIndex];
  if (!isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      setTimeout(() => (isDeleting = true), 1200);
    }
  } else {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}
if (typingElement) {
  typeEffect();
}

/* =========================
   SKILLS PROGRESS ANIMATION
========================= */
const skillSection = document.querySelector("#skills");
const progressBars = document.querySelectorAll(".progress");

if (skillSection) {
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        progressBars.forEach((bar) => {
          bar.style.width = bar.getAttribute("data-width");
        });

        observer.unobserve(skillSection);
      });
    },
    { threshold: 0.3 },
  );

  skillObserver.observe(skillSection);
}

// HAMBURGER
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");

    // Update accessibility state
    const expanded = hamburger.classList.contains("active");
    hamburger.setAttribute("aria-expanded", expanded);
  });

  // Close mobile menu when a nav link is clicked
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");

      // Reset accessibility state
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

/* ===================
   FOOTER YEAR UPDATE 
   ==================== */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/*BACK TO TOP BUTTON*/
const topBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

//CONTACT FORM SUBMISSION
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#from-name");
const emailInput = document.querySelector("#from-email");
const messageElement = document.querySelector("#message");
form.addEventListener("submit", function (e) {
  console.log("JavaScript is working");
  e.preventDefault();
  // Validate name
  const name = nameInput.value.trim();
  if (name === "") {
    alert("Please enter your name.");
    return;
  }
  // Validate email
  const email = emailInput.value.trim();
  if (email === "") {
    alert("Please enter your email.");
    return;
  }
  if (!emailInput.validity.valid) {
    alert("Please enter a valid email address.");
    return;
  }
  // Validate message
  const message = messageElement.value.trim();
  if (message === "") {
    alert("Please enter your message.");
    return;
  }
  if (!emailInput.validity.valid) {
    alert("Please enter a valid email address.");
    return;
  }
  // Send the form using EmailJS
  emailjs.init({
    publicKey: "dW93icgjj9vu7snSg",
  });
  emailjs
    .sendForm("service_lv3z6sd", "template_880okis", form)
    .then(() => {
      alert("Message sent successfully!");
      form.reset();
    })
    .catch((error) => {
      console.error(error);
      alert("Failed to send message.");
    });

  showNotification("Your message has been sent successfully!", "success");

  showNotification("Message delivery failed. Please try again.", "error");
});

//MESSAGE CHARACTER COUNTER
const messageBox = form.message;
messageBox.maxLength = 500;
if (messageBox) {
  const counter = document.createElement("small");
  counter.textContent = "0 characters";
  counter.classList.add("message-counter");
  messageBox.insertAdjacentElement("afterend", counter);
  messageBox.addEventListener("input", () => {
    const length = messageBox.value.length;

    counter.textContent = `${length}characters`;

    counter.textContent = `${length} / 500 characters`;
  });
}

// * PROJECTS SEARCH *//
const projectSearch = document.querySelector("#projectSearch");
console.log(projectSearch);
const clearSearch = document.querySelector("#clearSearch");
const noProjectsMessage = document.querySelector("#noProjectsMessage");

//Search Projects
projectSearch.addEventListener("input", function () {
  const searchTerm = projectSearch.value.toLowerCase().trim();

  const projectCards = document.querySelectorAll(".project-card");

  const projectCount = document.querySelector("#projectCount");

  const matchingCards = Array.from(projectCards).filter(function (card) {
    return card.textContent.toLowerCase().includes(searchTerm);
  });

  Array.from(projectCards).forEach(function (card) {
    card.style.display = matchingCards.includes(card) ? "" : "none";

    noProjectsMessage.hidden = matchingCards.length > 0;

    const count = matchingCards.length;

    projectCount.textContent = `${count} ${count === 1 ? "project" : "projects"} found`;
  });

  //Clear Search
  clearSearch.addEventListener("click", function () {
    projectSearch.value = "";
    projectSearch.dispatchEvent(new Event("input")); //dispatchEvent() helps us to use the existing input event listener instead of repeating ALL filtering, counter and message logic.
  });
});

//JS Generated Cards
const projectsGrid = document.querySelector(".projects-grid");
console.log(projectsGrid);

const project1 = {
  title: "Personal Portfolio",
  image: "images/hero.jpeg",
  description:
    "A Responsive personal website built with HTML, CSS and JavaScript.",
  details:
    "A personal portfolio designed to present my web development work, skills and professional profile in a responsive layout.",
  technologies: ["HTML", "CSS", "JavaScript"],
  liveDemo: "index.html",
  category: "Web Development",
};

console.log(project1.title);
console.log(project1.image);
console.log(project1.description);
console.log(project1.liveDemo);

const project2 = {
  title: "Barbershop Website",
  image: "images/barbershop-hero.jpeg",
  description: " A responsive website for a modern barbershop.",
  details:
    "A responsive barbershop website showcasing grooming services, pricing and an interactive appointment booking experience.",
  technologies: ["HTML", "CSS", "JavaScript"],
  liveDemo: "barbershop/index.html",
  category: "Web Development",
};

const project3 = {
  title: "Tutoring Institution Website",
  image: "images/wpls.jpeg",
  description: "A responsive website for a tutoring institution.",
  details:
    "A responsive website for a tutoring institute, presenting educational services, learning programmes and information for prospective students.",
  technologies: ["HTML", "CSS", "JavaScript"],
  liveDemo: "WPLS/index.html",
  category: "Web Development",
};

const project4 = {
  title: "AmaniARTS",
  image: "AmaniARTS/assets/images/AAhero.jpeg",
  description: " A responsive website for a carpentry workshop.",
  details:
    " A business website designed to portray carpentry services, completed work and the business's craftsmanship to potential customers.",
  technologies: ["HTML", "CSS", "JavaScript"],
  liveDemo: "AmaniARTS/index.html",
  category: "Business Website",
};

const projects = [project1, project2, project3, project4];
console.log(projects);

//Render Projects
function renderProjects() {
  projects.forEach(function (project) {
    const newProject = document.createElement("div");

    newProject.classList.add("project-card");

    newProject.dataset.projectIndex = projects.indexOf(project);

    newProject.innerHTML = `
<div class="project-image">
 <img src="${project.image}"
alt="${project.title}"
width:"400"
height="300"
loading="lazy"
</div>

<div class="project-content">
<h3>${project.title}</h3>
<p class="project-category">${project.category}</p>
<p>${project.description}</p>
<p>${project.details}</p>
<p>${project.technologies.join(" - ")}</p>

<div class="project-buttons">
<a href="${project.liveDemo}"
target="_blank"
class="btn">
Live Demo
</a>
</div>
</div>
`;
    projectsGrid.appendChild(newProject);
  });
}

renderProjects();

//PROJECT DETAILS MODAL
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDetails = document.getElementById("modalDetails");
const modalTechnologies = document.getElementById("modalTechnologies");
const modalLiveDemo = document.getElementById("modalLiveDemo");

const previousProject = document.getElementById("previousProject");
const nextProject = document.getElementById("nextProject");

let currentProjectIndex = 0;
let visibleProjectIndexes = [];

//showProject()
function showProject(index) {
  const projectIndex = visibleProjectIndexes[index];

  const project = projects[projectIndex];

  if (!project) return;
  currentProjectIndex = index;
  modalImage.src = project.image;
  modalImage.alt = project.title;
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalDetails.textContent = project.details;
  modalTechnologies.textContent = project.technologies.join(" - ");
  modalLiveDemo.href = project.liveDemo;

  console.log("Selected:", project1.title);
  console.log("Assigned URL:", modalLiveDemo);
  previousProject.disabled = currentProjectIndex === 0;
  nextProject.disabled =
    currentProjectIndex === visibleProjectIndexes.length - 1;
}
//Previous button
previousProject.addEventListener("click", function () {
  if (currentProjectIndex > 0) {
    showProject(currentProjectIndex - 1);
  }
});

//Next button
nextProject.addEventListener("click", function () {
  if (currentProjectIndex < visibleProjectIndexes.length - 1) {
    showProject(currentProjectIndex + 1);
  }
});

projectsGrid.addEventListener("click", function (event) {
  const card = event.target.closest(".project-card");
  if (!card) return;

  const projectIndex = Number(card.dataset.projectIndex);

  const project = projects[projectIndex];

  visibleProjectIndexes = Array.from(projectsGrid.children)
    .filter(function (projectCard) {
      return projectCard.style.display !== "none";
    })
    .map(function (projectCard) {
      return Number(projectCard.dataset.projectIndex);
    });

  currentProjectIndex = visibleProjectIndexes.indexOf(projectIndex);

  if (!project) return;
  showProject(currentProjectIndex);

  projectModal.style.display = "flex";
  document.documentElement.style.overflow = "hidden";

  modalClose.addEventListener("click", function () {
    projectModal.style.display = "none";
    document.body.style.overflow = "";
  });

  projectModal.addEventListener("click", function (event) {
    if (event.target === projectModal) {
      projectModal.style.display = "none";
      document.documentElement.style.overflow = "";
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      projectModal.style.display = "none";
    }
  });
});

//FILTER BUTTONS
const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log(button.dataset.category);

    const selectedCategory = button.dataset.category;

    localStorage.setItem("projectCategory", selectedCategory);

    console.log("Selected:", selectedCategory);

    projectCards.forEach(function (card) {
      const categoryElement = card.querySelector(".project-category");
      if (categoryElement === null) {
        console.warn("Missing category in:", card);
        return;
      }

      const cardCategory = categoryElement.textContent.trim();
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    const visibleProjects = Array.from(projectCards).filter(function (card) {
      return card.style.display !== "none";
    }).length;
    projectCount.textContent = `${visibleProjects} ${visibleProjects === 1 ? "project" : "projects"} found`;
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");
  });
});

const savedCategory = localStorage.getItem("projectCategory");

if (savedCategory) {
  const savedButton = Array.from(filterButtons).find(
    (button) => button.dataset.category === savedCategory,
  );

  if (savedCategory) {
    savedButton.click();
  }
}

console.log(projects[1].liveDemo);
console.log(document.getElementById("modalLiveDemo").href);

console.log("Selected:", project1.title);
console.log("Assigned URL:", modalLiveDemo);

//============================
//  Notification SYSTEM
//===========================

function showNotification(message, type = "info", duration = 4000) {
  const container = document.getElementById("notificationContainer");

  //Testing existence of container
  if (!container) {
    console.log("Notification container not found.");
    return;
  }

  //Validating notification type
  const allowedTypes = ["success", "error", "warning", "info"];

  if (!allowedTypes.includes(type)) {
    type = "info";
  }

  //Creating notification element
  const notification = document.createElement("div");

  notification.className = `notification $ {type}`;

  notification.setAttribute("role", type === "error" ? "alert" : "status");

  //Create message Element
  const messageElement = document.createElement("span");

  messageElement.className = "notification-message";
  //textContent prevents HTML injection
  messageElement.textContent = message;

  //close button
  const closeButton = document.createElement("button");

  closeButton.className = "notification-close";
  closeButton.textContent = "x";

  closeButton.setAttribute("aria-label", "close notification");

  //Adding elements to notification
  notification.appendChild(messageElement);
  notification.appendChild(closeButton);

  //Adding notification to page
  container.appendChild(notification);

  //Showing notification
  requestAnimationFrame(() => {
    notification.classList.add("show");
  });

  //Removing notfn ftn
  function removeNotification() {
    notification.classList.remove("show");

    setTimeout(() => {
      notification.remove();
    }, 300);
  }

  //Closing manually
  closeButton.addEventListener("click", removeNotification);

  //Automatic dismissal
  let notificationTimer;

  function startTimer() {
    if (duration <= 0) return;

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(removeNotification, duration);
  }

  //Pausing dismissal while hovering
  notification.addEventListener("mouseenter", () => {
    clearTimeout(notificationTimer);
  });

  notification.addEventListener("mouseleave", startTimer);

  //Pausing dismissal while key-board focused
  notification.addEventListener("focusin", () => {
    clearTimeout(notificationTimer);
  });

  notification.addEventListener("focusout", startTimer);

  startTimer();
}

showNotification("Message sent successfully!", "success");

showNotification("Something went wrong. Please try again.", "error");

showNotification(" Please complete all required fields.", "warning");

showNotification("Your download is starting.", "info");

showNotification("Your changes have been saved.", "success", 8000);
