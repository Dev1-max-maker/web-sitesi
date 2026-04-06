(function () {
  var yil = document.getElementById("yil");
  if (yil) yil.textContent = String(new Date().getFullYear());

  var toggle = document.querySelector(".nav__toggle");
  var list = document.getElementById("nav-menu");
  if (toggle && list) {
    toggle.addEventListener("click", function () {
      var open = list.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    list.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        list.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
