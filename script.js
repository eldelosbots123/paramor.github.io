const gift = document.getElementById("gift");

gift.addEventListener("click", () => {
  gift.classList.toggle("active");
});

const scratch = document.getElementById("scratch");

const noti = document.getElementById("noti");

let active = false;

scratch.addEventListener("click", () => {
  if (active) return;

  active = true;

  scratch.classList.add("active");

  navigator.clipboard.writeText(
    "BQ2BQ-F9N9M-ELAJZ Regalitu para mi amorcito. Te quiero musho😛",
  );

  noti.textContent =
    "NOTIFICACIÓN: HAS CÓPIADO EL CODIGO MI AMORRRR 7w7. Feliz navidade :3";
});
