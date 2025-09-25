document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("contactBtn");
  const info = document.getElementById("contactInfo");
 
  btn.addEventListener("click", () => {
    if (info.style.display === "none" || info.style.display === "") {
      info.style.display = "block";
      btn.textContent = "Ocultar contacto";
    } else {
      info.style.display = "none";
      btn.textContent = "Contáctame";
    }
  });
});