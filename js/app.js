(() => {
  document.querySelectorAll(".dock").forEach(dock => {
    const items = [...dock.querySelectorAll(".dock-item")];
    const isPremium = dock.classList.contains("premium-dock");

    items.forEach(item => {
      item.addEventListener("click", () => {
        items.forEach(button => {
          button.classList.remove("active", "show-tip");
          button.setAttribute("aria-current", "false");
        });
        item.classList.add("active");
        item.setAttribute("aria-current", "page");

        if (isPremium) item.classList.add("show-tip");
        const status = document.querySelector(".status");
        status.textContent = `${item.dataset.label} selected in ${isPremium ? "Premium" : "Basic"} dock.`;
      });

      if (isPremium) {
        item.addEventListener("mouseenter", () => {
          items.forEach(button => button.classList.remove("show-tip"));
          item.classList.add("show-tip");
        });
        item.addEventListener("mouseleave", () => {
          if (!item.classList.contains("active")) item.classList.remove("show-tip");
        });
        item.addEventListener("focus", () => {
          items.forEach(button => button.classList.remove("show-tip"));
          item.classList.add("show-tip");
        });
        item.addEventListener("blur", () => {
          if (!item.classList.contains("active")) item.classList.remove("show-tip");
        });
      }
    });
    items[0].setAttribute("aria-current", "page");
  });
})();