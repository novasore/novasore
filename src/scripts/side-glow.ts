/**
 * Resplandor lateral (src/styles/side-glow.css): la respiración empieza
 * cuando el resplandor entra en pantalla, desde su punto más tenue. Al
 * salir se quita la clase y la animación vuelve al inicio. Se ejecuta una
 * sola vez aunque lo importen varias secciones.
 */
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    entry.target.classList.toggle("is-glow-on", entry.isIntersecting);
  }
});

document.querySelectorAll(".side-glow").forEach((el) => io.observe(el));

export {};
