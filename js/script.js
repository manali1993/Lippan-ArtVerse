/* Lippan ArtVerse — shared site behaviour (mobile nav, gallery lightbox, contact form) */

document.addEventListener("DOMContentLoaded", function () {
  setActiveNavLink();
  setupMobileNav();
  setupGalleryLightbox();
  setupContactForm();
  setYear();
});

/** Highlights the nav link matching the current page. */
function setActiveNavLink() {
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(function (link) {
    var linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
}

/** Wires up the hamburger button that opens/closes the nav on small screens. */
function setupMobileNav() {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/** Opens gallery images in a full-screen lightbox with caption + close controls. */
function setupGalleryLightbox() {
  var lightbox = document.querySelector(".lightbox");
  if (!lightbox) return;

  var lightboxImg = lightbox.querySelector("img");
  var lightboxCaption = lightbox.querySelector(".lightbox-caption");
  var closeBtn = lightbox.querySelector(".lightbox-close");

  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      var img = item.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.alt;
      lightbox.classList.add("is-open");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
  });
}

/**
 * The contact form has no backend yet, so on submit it validates the fields
 * and opens the visitor's email client with the message pre-filled.
 */
function setupContactForm() {
  var form = document.querySelector(".contact-form");
  if (!form) return;

  var status = form.querySelector(".form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = form.querySelector("#name").value.trim();
    var email = form.querySelector("#email").value.trim();
    var message = form.querySelector("#message").value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email, and message.";
      status.className = "form-status error";
      return;
    }

    var subject = encodeURIComponent("Inquiry from " + name + " — Lippan ArtVerse");
    var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    var mailtoLink = "mailto:hello@lippanartverse.com?subject=" + subject + "&body=" + body;

    window.location.href = mailtoLink;

    status.textContent = "Opening your email app to send this message...";
    status.className = "form-status success";
    form.reset();
  });
}

function setYear() {
  var yearEl = document.querySelector("#current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
