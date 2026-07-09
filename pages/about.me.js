// Fade-in
window.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".about-container");

  section.style.opacity = "0";
  section.style.transform = "translateY(40px)";

  setTimeout(() => {
    section.style.transition = "all 0.8s ease";
    section.style.opacity = "1";
    section.style.transform = "translateY(0)";
  }, 200);
});

// Stats count animation
const stats = document.querySelectorAll(".stat h2");

stats.forEach(stat => {
  let target = stat.innerText;
  
  if (!isNaN(target)) {
    let count = 0;
    let interval = setInterval(() => {
      count++;
      stat.innerText = count;

      if (count >= target) {
        clearInterval(interval);
        stat.innerText = target + "+";
      }
    }, 30);
  }
});