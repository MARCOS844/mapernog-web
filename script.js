// ANIMACIONES
const elementos = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  elementos.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight) {
      el.classList.add("show");
    }
  });
});

// FORMULARIO → ABRE CORREO
document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const mensaje = document.getElementById("mensaje").value;

  const mail = `mailto:mapernog2024@gmail.com?subject=Contacto Web&body=Nombre: ${nombre}%0ACorreo: ${correo}%0AMensaje: ${mensaje}`;

  window.location.href = mail;
});