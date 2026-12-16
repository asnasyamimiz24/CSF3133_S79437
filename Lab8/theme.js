document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    const nowYear = new Date().getFullYear();
    yearSpan.textContent = nowYear > 2026 ? `2026–${nowYear}` : "2026";
  }

  const navCollapse = document.getElementById("navbarMenu");
  const navLinks = document.querySelectorAll(".resort-navbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  const targets = [
    { id: "home", elLink: document.querySelector('.resort-navbar .nav-link[href="#home"]') },
    { id: "about", elLink: document.querySelector('.resort-navbar .nav-link[href="#about"]') },
    { id: "rooms", elLink: document.querySelector('.resort-navbar .nav-link[href="#rooms"]') },
    { id: "contact", elLink: document.querySelector('.resort-navbar .nav-link[href="#contact"]') }
  ];

  const setActiveByScroll = () => {
    const pos = window.scrollY + 140;
    let current = targets[0];

    targets.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section && section.offsetTop <= pos) {
        current = item;
      }
    });

    navLinks.forEach((l) => l.classList.remove("active"));
    if (current && current.elLink) {
      current.elLink.classList.add("active");
    }
  };

  window.addEventListener("scroll", setActiveByScroll, { passive: true });
  setActiveByScroll();

  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.getAttribute("data-room");
      if (roomSelect && roomName) {
        roomSelect.value = roomName;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const modalEnquireLink = document.getElementById("modalEnquireLink");
  const offerModalEl = document.getElementById("offerModal");
  if (modalEnquireLink && offerModalEl) {
    modalEnquireLink.addEventListener("click", () => {
      bootstrap.Modal.getInstance(offerModalEl)?.hide();
    });
  }

  const enquiryForm = document.getElementById("enquiryForm");
  const formSuccessAlert = document.getElementById("formSuccessAlert");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!enquiryForm.checkValidity()) {
        enquiryForm.classList.add("was-validated");
        formSuccessAlert?.classList.add("d-none");
        return;
      }

      enquiryForm.classList.add("was-validated");
      if (formSuccessAlert) {
        const guest = document.getElementById("fullName").value.trim();
        const room = document.getElementById("roomType").value;
        formSuccessAlert.textContent = `Thank you, ${guest}! Your enquiry for ${room} has been submitted.`;
        formSuccessAlert.classList.remove("d-none");
      }
    });
  }
});