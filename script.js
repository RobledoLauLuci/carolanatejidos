document.addEventListener('DOMContentLoaded', () => {

  // 1. LÓGICA DEL MENÚ DESPLEGABLE (Ejecutar en todas las páginas)
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
          // Esta línea alterna la clase 'is-open'
          navMenu.classList.toggle('is-open');
      });
      
      // Cierra el menú cuando se hace clic en un enlace (para direccionar)
      const navLinks = navMenu.querySelectorAll('a');
      navLinks.forEach(link => {
          link.addEventListener('click', () => {
              navMenu.classList.remove('is-open'); // Quita la clase para ocultar
          });
      });
  }

  // 2. LÓGICA DEL FORMULARIO DE CONTACTO (Ejecutar SOLO si el formulario existe)
  // Primero, verificamos si el elemento con ID "formContacto" existe en esta página.
  const formContacto = document.getElementById("formContacto");

  if (formContacto) {
      // Si el formulario existe, agregamos el listener.
      formContacto.addEventListener("submit", function(e) {
          e.preventDefault(); // Evitar el envío del formulario

          const nombre = document.getElementById('nombre').value;
          const email = document.getElementById('email').value;
          const mensaje = document.getElementById('mensaje').value;

          // Mostrar mensaje de agradecimiento
          alert("Gracias por contactarte con Carolana Tejidos 💕");

          // Crear el texto para enviar por WhatsApp
          const texto = `Nombre: ${nombre}\nEmail: ${email}\nMensaje: ${mensaje}`;
          const numero = '+5493415698698'; // Tu número

          // Crear la URL para WhatsApp
          const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
          window.open(url, '_blank'); // Abrir la URL en una nueva pestaña
      });
  }
});
