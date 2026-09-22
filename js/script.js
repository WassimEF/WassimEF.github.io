// Menu de navigation mobile
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Ferme le menu mobile après un clic sur un lien
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
});

// Aperçu flottant au survol des documents (CV / Lettre de motivation)
document.addEventListener("DOMContentLoaded", function () {
  const bubble = document.getElementById("doc-preview-bubble");
  if (!bubble) return;

  const bubbleImg = bubble.querySelector("img");
  const rows = document.querySelectorAll(".doc-row[data-preview]");
  const offset = 20;

  function placeBubble(event) {
    const margin = 16;
    let x = event.clientX + offset;
    let y = event.clientY + offset;

    const bubbleRect = bubble.getBoundingClientRect();
    if (x + bubbleRect.width + margin > window.innerWidth) {
      x = event.clientX - bubbleRect.width - offset;
    }
    if (y + bubbleRect.height + margin > window.innerHeight) {
      y = event.clientY - bubbleRect.height - offset;
    }

    bubble.style.left = x + "px";
    bubble.style.top = y + "px";
  }

  rows.forEach(function (row) {
    row.addEventListener("mouseenter", function () {
      const src = row.getAttribute("data-preview");
      bubbleImg.src = src;
      bubbleImg.alt = "Aperçu de " + row.querySelector(".doc-row-title").textContent;
      bubble.classList.add("is-visible");
    });

    row.addEventListener("mousemove", placeBubble);

    row.addEventListener("mouseleave", function () {
      bubble.classList.remove("is-visible");
    });
  });
});
