const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const menu = document.querySelector(".nav-menu");

if (menu) {
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) {
      menu.removeAttribute("open");
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.removeAttribute("open"));
  });
}
