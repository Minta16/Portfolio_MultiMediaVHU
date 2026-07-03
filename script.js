const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const typingText = document.getElementById("typingText");
const projectGrid = document.getElementById("projectGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cursor = document.querySelector(".cursor");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

const typingWords = [
  "Truyền thông đa phương tiện",
  "Sáng tạo nội dung",
  "Thiết kế truyền thông",
  "Quay dựng video"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = typingWords[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 55 : 90;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    speed = 300;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

const projects = [
  {
    title: "Chiến dịch truyền thông sinh viên",
    category: "event",
    categoryText: "Sự kiện",
    image: "assets/project1.jpg",
    desc: "Xây dựng ý tưởng truyền thông, nội dung đăng tải và hình ảnh cho hoạt động sinh viên cấp trường.",
    tags: ["Event", "Content", "Media"]
  },
  {
    title: "Video quảng bá thương hiệu",
    category: "video",
    categoryText: "Video",
    image: "assets/project2.jpg",
    desc: "Sản xuất video ngắn phục vụ truyền thông mạng xã hội với nhịp dựng nhanh, hình ảnh trẻ trung.",
    tags: ["Video", "Editing", "Social"]
  },
  {
    title: "Bộ poster truyền thông",
    category: "design",
    categoryText: "Thiết kế",
    image: "assets/project3.jpg",
    desc: "Thiết kế poster, banner và ấn phẩm online theo phong cách hiện đại, rõ thông điệp.",
    tags: ["Poster", "Design", "Branding"]
  },
  {
    title: "Ảnh sự kiện cấp trường",
    category: "event",
    categoryText: "Sự kiện",
    image: "assets/project4.jpg",
    desc: "Ghi lại các khoảnh khắc nổi bật trong sự kiện, hoạt động sinh viên và truyền thông nội bộ.",
    tags: ["Photography", "Event", "Story"]
  }
];

function renderProjects(filter = "all") {
  projectGrid.innerHTML = "";

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  filteredProjects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card reveal active";

    card.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="${project.title}">
      </div>

      <div class="project-content">
        <span class="category">${project.categoryText}</span>
        <h3>${project.title}</h3>
        <p>${project.desc}</p>

        <div class="project-tags">
          ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </div>
    `;

    projectGrid.appendChild(card);
  });
}

renderProjects();

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    renderProjects(filter);
  });
});

function revealOnScroll() {
  const revealElements = document.querySelectorAll(".reveal");

  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

window.addEventListener("mousemove", (e) => {
  if (window.innerWidth > 900) {
    cursor.style.display = "block";
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  }
});

document.querySelectorAll("a, button, .project-card, .skill-card").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.9)";
    cursor.style.background = "rgba(255, 78, 205, 0.18)";
  });

  item.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
    cursor.style.background = "transparent";
  });
});
