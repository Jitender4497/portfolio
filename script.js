document.addEventListener("DOMContentLoaded", function () {
  console.log("Portfolio Loaded");

  /* ================= LOTTIE ANIMATIONS ================= */
  const customerLottie = document.getElementById("customerLottie");
  if (customerLottie) {
    lottie.loadAnimation({
      container: customerLottie,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "images/project1.json"
    });
  }

  const project2 = document.getElementById("project2Lottie");
  if (project2) {
    lottie.loadAnimation({
      container: project2,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "images/project2.json"
    });
  }

  const project3 = document.getElementById("project3Lottie");
  if (project3) {
    lottie.loadAnimation({
      container: project3,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "images/project3.json"
    });
  }

  const project4 = document.getElementById("project4Lottie");
  if (project4) {
    lottie.loadAnimation({
      container: project4,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "images/project4.json"
    });
  }

  /* ================= FADE-IN ON SCROLL ================= */
  const faders = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  faders.forEach(el => observer.observe(el));

  /* ================= SKILL BAR WIDTH FIX ================= */
  document.querySelectorAll(".bar > div").forEach(bar => {
    const level = bar.getAttribute("data-level");
    if (level) {
      bar.style.width = level;
    }
  });

  /* ================= HAMBURGER MENU ================= */
  const hamburger = document.getElementById("hamburger");
  const nav = document.querySelector(".navbar nav");
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
  /* LOTTIE ANIMATIONS */
  const animations = [
    { id: "customerLottie", path: "images/project1.json" },
    { id: "project2Lottie", path: "images/project2.json" },
    { id: "project3Lottie", path: "images/project3.json" },
    { id: "project4Lottie", path: "images/project4.json" }
  ];

  animations.forEach(anim => {
    const el = document.getElementById(anim.id);
    if (el) {
      lottie.loadAnimation({
        container: el, renderer: "svg", loop: true, autoplay: true, path: anim.path
      });
    }
  });

  /* SMOOTH SCROLL - FIXED TO ALLOW GITHUB LINKS */
  document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  /* SKILL BARS */
  document.querySelectorAll(".bar > div").forEach(bar => {
    bar.style.width = bar.getAttribute("data-level") || "0%";
  });

  });
});