(() => {
  const drawer = document.getElementById("site-drawer");
  if (!drawer.showModal) return;
  const menu = document.querySelector(".hamburger");
  const links = document.getElementById("site-nav");
  const smallScreen = window.matchMedia("(max-width: 768px)");
  let previousOverflow;

  function arrangeNavigation() {
    if (smallScreen.matches) {
      drawer.append(links);
    } else {
      if (drawer.open) drawer.close();
      menu.before(links);
    }
    menu.hidden = !smallScreen.matches;
  }

  menu.addEventListener("click", () => {
    previousOverflow = document.body.style.overflow;
    drawer.showModal();
    document.body.style.overflow = "hidden";
  });
  drawer.addEventListener("close", () => {
    document.body.style.overflow = previousOverflow;
  });
  drawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      drawer.close();
    } else if (event.target === drawer) {
      const box = drawer.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right) drawer.close();
    }
  });
  smallScreen.addEventListener("change", arrangeNavigation);
  arrangeNavigation();
})();
