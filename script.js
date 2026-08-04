const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".primary-nav");
const menuTrigger = document.querySelector(".menu-trigger");
const menuParent = document.querySelector(".has-menu");

const closeNavigation = () => {
  nav?.classList.remove("open");
  menuParent?.classList.remove("open");
  navToggle?.setAttribute("aria-expanded", "false");
  menuTrigger?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

navToggle?.addEventListener("click", () => {
  const willOpen = !nav.classList.contains("open");
  nav.classList.toggle("open", willOpen);
  navToggle.setAttribute("aria-expanded", String(willOpen));
  document.body.classList.toggle("menu-open", willOpen);
});

menuTrigger?.addEventListener("click", () => {
  if (window.innerWidth > 1100) return;
  const willOpen = !menuParent.classList.contains("open");
  menuParent.classList.toggle("open", willOpen);
  menuTrigger.setAttribute("aria-expanded", String(willOpen));
});

document.querySelectorAll(".primary-nav a, .mega-menu a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) closeNavigation();
});

const updateHeader = () => {
  header?.classList.toggle("scrolled", window.scrollY > 30);
};
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -45px" }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
  revealObserver.observe(element);
});

document.querySelectorAll(".service-expand").forEach((button) => {
  button.addEventListener("click", () => {
    const row = button.closest(".service-row");
    const willOpen = !row.classList.contains("open");
    row.classList.toggle("open", willOpen);
    button.setAttribute("aria-expanded", String(willOpen));
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const wasOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      openItem.classList.remove("open");
      openItem.querySelector("button")?.setAttribute("aria-expanded", "false");
    });

    if (!wasOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector(".project-form");
form?.addEventListener("submit", (event) => {
  const serviceSelected = form.querySelector('input[name="services[]"]:checked');
  if (serviceSelected) return;

  event.preventDefault();
  const fieldset = form.querySelector("fieldset");
  fieldset.scrollIntoView({ behavior: "smooth", block: "center" });
  fieldset.style.outline = "1px solid #ff5a0a";
  fieldset.style.outlineOffset = "10px";

  const existingMessage = fieldset.querySelector(".field-error");
  if (!existingMessage) {
    const message = document.createElement("p");
    message.className = "field-error";
    message.textContent = "Select at least one service to continue.";
    message.style.cssText =
      "margin:12px 0 0;color:#ff7131;font-size:12px;text-transform:none;letter-spacing:0;";
    fieldset.append(message);
  }
});

form?.querySelectorAll('input[name="services[]"]').forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    if (!form.querySelector('input[name="services[]"]:checked')) return;
    const fieldset = form.querySelector("fieldset");
    fieldset.style.outline = "";
    fieldset.style.outlineOffset = "";
    fieldset.querySelector(".field-error")?.remove();
  });
});
