document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  highlightActiveNavLink();
  initProjectFilters();
  initContactFormPreview();
});

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    if (toggleBtn) {
      const isLight = theme === "light";
      toggleBtn.textContent = isLight ? "☾ Dark" : "☀ Light";
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    }
  };

  const savedTheme = localStorage.getItem("theme") || "dark";
  applyTheme(savedTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current === "light" ? "dark" : "light");
  });
}

function initMobileNav() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navList = document.getElementById("primary-nav-list");
  if (!toggleBtn || !navList) return;

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    toggleBtn.setAttribute("aria-expanded", String(nextState));
    navList.classList.toggle("is-open", nextState);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navList.classList.contains("is-open")) {
      toggleBtn.setAttribute("aria-expanded", "false");
      navList.classList.remove("is-open");
      toggleBtn.focus();
    }
  });
}

function highlightActiveNavLink() {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
}

function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".case-study-card");
  const statusEl = document.getElementById("filter-status");

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedCategory = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const matches = selectedCategory === "all" || categories.includes(selectedCategory);
        card.classList.toggle("is-hidden", !matches);
        if (matches) visibleCount += 1;
      });

      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} case ${visibleCount === 1 ? "study" : "studies"} (${selectedCategory}).`;
      }
    });
  });
}

function initContactFormPreview() {
  const form = document.getElementById("inquiry-form");
  const previewBox = document.getElementById("submission-preview");
  const previewContent = document.getElementById("preview-content");

  if (!form || !previewBox || !previewContent) return;

  const fields = Array.from(form.querySelectorAll("input, select, textarea"));

  const validateField = (field) => {
    const errorEl = document.getElementById(`${field.id}-error`);
    let message = "";

    if (field.validity.valueMissing) {
      message = "This field is required.";
    } else if (field.validity.typeMismatch && field.type === "email") {
      message = "Please enter a valid email address (e.g., name@domain.com).";
    } else if (field.validity.tooShort) {
      message = `Please enter at least ${field.minLength} characters.`;
    }

    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    field.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
    return true;
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => {
      if (field.value.trim() !== "" || field.hasAttribute("aria-invalid")) {
        validateField(field);
      }
    });

    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    fields.forEach((field) => {
      const valid = validateField(field);
      if (!valid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("visitor_name") || "").trim();
    const email = String(formData.get("visitor_email") || "").trim();
    const category = String(formData.get("project_category") || "").trim();
    const brief = String(formData.get("project_brief") || "").trim();

    previewContent.innerHTML = "";
    const summaryList = document.createElement("ul");
    const entries = [
      ["Sender", name],
      ["Reply Email", email],
      ["Category", category],
      ["Brief", brief]
    ];

    entries.forEach(([label, val]) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      const span = document.createElement("span");
      span.textContent = val;
      li.append(strong, span);
      summaryList.appendChild(li);
    });

    previewContent.appendChild(summaryList);
    previewBox.hidden = false;
    previewBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
