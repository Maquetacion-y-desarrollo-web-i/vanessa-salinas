const arte = document.querySelector(".kinetic-art");
const boton = document.querySelector(".art-control");

boton.addEventListener("click", () => {
  const activo = arte.classList.toggle("is-active");
  boton.setAttribute("aria-pressed", activo);
});

const themeSwitch = document.querySelector('.theme__switch');

themeSwitch.addEventListener('click', () => {
    const dark = document.body.classList.toggle('theme--dark');
    themeSwitch.classList.toggle('theme__switch--on', dark);
    themeSwitch.setAttribute('aria-pressed', dark);
});