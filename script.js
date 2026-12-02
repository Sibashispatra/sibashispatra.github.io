document.getElementById("year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(".section, .stats, .profile-card");

revealTargets.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(18px)";
  element.style.transition = "opacity 700ms ease, transform 700ms ease";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((element) => observer.observe(element));
