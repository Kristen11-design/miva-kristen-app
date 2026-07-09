const form = document.getElementById("form");
const status = document.getElementById("status");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  status.innerText = "Sending...";

  setTimeout(() => {
    status.innerText = "Message sent successfully!";
    form.reset();
  }, 1500);
});