console.log("Site chargé avec succès");

/* =========================
   ANIMATION AU SCROLL
   ========================= */
const reveals = document.querySelectorAll(".reveal");

function revealOnLoad() {
  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 50) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("load", revealOnLoad);
window.addEventListener("scroll", revealOnLoad);

/* =========================
   FORMULAIRE DE CONTACT
   ========================= */
const form = document.getElementById("contactForm");

if (form) {
  const feedback = document.getElementById("feedback");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      feedback.textContent = "❌ Tous les champs sont obligatoires.";
      feedback.style.color = "red";
      return;
    }

    feedback.textContent = "✅ Votre message a bien été envoyé.";
    feedback.style.color = "green";
    form.reset();
  });
}
