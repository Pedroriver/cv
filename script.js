/* ============================================================
   script.js — comportamiento de tu currículum
   1. Anima las barras de habilidades al abrir la página.
   2. Pone el año actual en el pie.
   3. Conecta el botón de imprimir / guardar como PDF.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

  // 1. Barras de habilidades: parten de 0 y crecen hasta su nivel.
  //    El nivel de cada una está en data-nivel, en index.html.
  var barras = document.querySelectorAll(".barra-nivel span");
  barras.forEach(function (barra) {
    var nivel = barra.getAttribute("data-nivel") || "0";
    barra.style.width = "0%";
    // Doble requestAnimationFrame: deja que el navegador pinte
    // el 0% antes de animar hasta el nivel final.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        barra.style.width = nivel + "%";
      });
    });
  });

  // 2. Año actual en el pie de página.
  var anio = document.getElementById("anio");
  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  // 3. Botón de imprimir: abre el diálogo del navegador,
  //    desde donde también puedes guardarlo como PDF.
  var boton = document.getElementById("btn-imprimir");
  if (boton) {
    boton.addEventListener("click", function () {
      window.print();
    });
  }
});