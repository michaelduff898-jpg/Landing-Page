const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-navigation");
const preOrderSection = document.querySelector(".pre-order");
const preOrderForm = document.querySelector(".pre-order__form");

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNavigation.classList.toggle("is-open", !isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNavigation.classList.remove("is-open");
    }
  });
}

if (preOrderSection && preOrderForm) {
  const preOrderName = preOrderForm.querySelector("#pre-order-name");
  const preOrderStatus = preOrderForm.querySelector(".pre-order__status");
  const preOrderClose = preOrderSection.querySelector(".pre-order__close");
  const preOrderLinks = document.querySelectorAll('a[href="#pre-order"]');

  const openPreOrder = (event) => {
    event.preventDefault();
    if (!preOrderSection.open) {
      preOrderSection.showModal();
      preOrderName.focus({ preventScroll: true });
    }
  };

  preOrderLinks.forEach((link) => {
    link.setAttribute("aria-controls", preOrderSection.id);
    link.addEventListener("click", openPreOrder);
  });

  preOrderClose.addEventListener("click", () => preOrderSection.close());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && preOrderSection.open) {
      preOrderSection.close();
    }
  });
  preOrderSection.addEventListener("click", (event) => {
    const bounds = preOrderSection.getBoundingClientRect();
    const clickedOutside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (event.target === preOrderSection && clickedOutside) {
      preOrderSection.close();
    }
  });

  preOrderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    preOrderStatus.textContent = "";

    if (!preOrderForm.reportValidity()) {
      return;
    }

    preOrderStatus.textContent =
      "Your details are valid. Online ordering is not connected yet.";
  });
}