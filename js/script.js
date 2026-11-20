// =========================================================
// Menú del celular, menú que marca la sección actual,
// carrusel de capturas y vista ampliada de las imágenes.
// =========================================================

// ---------- Menú del celular ----------
const botonMenu = document.querySelector(".menu-boton");
const menuNav = document.getElementById("menu-nav");

botonMenu.addEventListener("click", function () {
  const abierto = menuNav.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
});
menuNav.querySelectorAll("a").forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    menuNav.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});

// ---------- Marca en el menú la sección que estás viendo ----------
const enlacesMenu = menuNav.querySelectorAll('a[href^="#"]:not(.menu-contacto)');
const secciones = Array.from(enlacesMenu).map(function (a) {
  return document.querySelector(a.getAttribute("href"));
});
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      enlacesMenu.forEach(function (a) {
        a.classList.toggle("actual", a.getAttribute("href") === "#" + entrada.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
secciones.forEach(function (s) { if (s) observador.observe(s); });

// ---------- Carrusel de capturas ----------
const leyendas = ["Página de inicio", "Tienda con productos y filtros", "Asesoría IA: chat de belleza"];

document.querySelectorAll(".carrusel").forEach(function (carrusel) {
  const imagenes = carrusel.querySelectorAll(".carrusel-marco img");
  const puntos = carrusel.querySelectorAll(".puntos button");
  const leyenda = carrusel.querySelector(".carrusel-leyenda");
  let actual = 0;
  let timer;

  function mostrar(posicion) {
    imagenes[actual].classList.remove("activa");
    puntos[actual].classList.remove("activo");
    puntos[actual].setAttribute("aria-selected", "false");
    actual = (posicion + imagenes.length) % imagenes.length;
    imagenes[actual].classList.add("activa");
    puntos[actual].classList.add("activo");
    puntos[actual].setAttribute("aria-selected", "true");
    leyenda.textContent = leyendas[actual] || "";
  }

  function arrancar() {
    // Cambia sola cada 5 segundos. Si no la quieres, borra esta función y sus llamadas.
    parar();
    timer = setInterval(function () { mostrar(actual + 1); }, 5000);
  }
  function parar() { clearInterval(timer); }

  carrusel.querySelector(".siguiente").addEventListener("click", function () { mostrar(actual + 1); arrancar(); });
  carrusel.querySelector(".anterior").addEventListener("click", function () { mostrar(actual - 1); arrancar(); });
  puntos.forEach(function (punto, i) {
    punto.addEventListener("click", function () { mostrar(i); arrancar(); });
  });

  // Se detiene cuando pasas el mouse o enfocas con el teclado
  carrusel.addEventListener("mouseenter", parar);
  carrusel.addEventListener("mouseleave", arrancar);
  carrusel.addEventListener("focusin", parar);
  carrusel.addEventListener("focusout", arrancar);

  // Deslizar con el dedo en el celular
  let inicioX = 0;
  carrusel.addEventListener("touchstart", function (e) { inicioX = e.touches[0].clientX; }, { passive: true });
  carrusel.addEventListener("touchend", function (e) {
    const diferencia = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(diferencia) > 50) { mostrar(actual + (diferencia < 0 ? 1 : -1)); arrancar(); }
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) arrancar();

  // Clic en una captura para verla grande
  const ventana = document.getElementById("ampliar");
  const imagenGrande = ventana.querySelector("img");
  imagenes.forEach(function (img) {
    img.addEventListener("click", function () {
      imagenGrande.src = img.src;
      imagenGrande.alt = img.alt;
      ventana.showModal();
    });
  });
});

const ventanaAmpliada = document.getElementById("ampliar");
ventanaAmpliada.querySelector(".cerrar").addEventListener("click", function () { ventanaAmpliada.close(); });
ventanaAmpliada.addEventListener("click", function (e) { if (e.target === ventanaAmpliada) ventanaAmpliada.close(); });

// ---------- El año del pie de página se actualiza solo ----------
document.getElementById("anio").textContent = new Date().getFullYear();
