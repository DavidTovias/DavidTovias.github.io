"use strict";

// Mobile navigation, shared by all pages.
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
function closeMenu() {
  if (!menuButton || !siteNav) return;
  siteNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
}
menuButton?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
siteNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && siteNav?.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 701px)").addEventListener("change", closeMenu);

// Presentation-only account forms: the backend will own passwords, sessions and validation.
const authForm = document.querySelector("#auth-form");
if (authForm) {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("modo");
  const isRegister = mode === "registro";
  const isStaff = mode === "encargado";
  const title = document.querySelector("#auth-title");
  const submit = document.querySelector("#submit-label");
  const tabs = document.querySelector(".auth-tabs");
  const google = document.querySelector("#google-btn");
  const separator = document.querySelector(".separator");
  const feedback = document.querySelector(".form-feedback");
  const password = document.querySelector("#password");
  authForm.querySelector('button[type="submit"]').disabled = false;

  title.textContent = isRegister ? "Lo bueno merece repetirse." : isStaff ? "Acceso del encargado." : "Qué gusto verte de nuevo.";
  submit.textContent = isRegister ? "Crear mi cuenta" : isStaff ? "Iniciar sesión" : "Entrar al club";
  password.autocomplete = isRegister ? "new-password" : "current-password";
  document.querySelectorAll("[data-mode]").forEach(tab => {
    const active = tab.dataset.mode === (isRegister ? "registro" : "login");
    tab.classList.toggle("active", active);
    if (active && !isStaff) tab.setAttribute("aria-current", "page");
  });
  if (isStaff) {
    tabs.hidden = true;
    google.hidden = true;
    separator.hidden = true;
    document.querySelector(".auth-eyebrow").textContent = "Solo para el encargado";
    document.querySelector(".auth-description").textContent = "Usa el correo autorizado y verificado del negocio.";
    document.querySelector(".auth-note").textContent = "El acceso del encargado se verificará en el servidor.";
    document.querySelector(".staff-back").hidden = false;
    authForm.style.marginTop = "22px";
  }
  const showFeedback = message => {
    feedback.textContent = message;
    feedback.hidden = false;
  };
  google.addEventListener("click", () => {
    showFeedback("Inicio de sesión con Google pendiente de integrar en el backend de Laravel.");
  });
  authForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!authForm.checkValidity()) {
      authForm.reportValidity();
      return;
    }
    // Nunca se transmite ni se guarda una contraseña en esta maqueta.
    password.value = "";
    showFeedback("Formulario válido. La autenticación estará disponible cuando conectemos Laravel y la base de datos. No se enviaron ni guardaron tus datos.");
  });
}
