document.addEventListener("DOMContentLoaded", () => {
  console.log("Sistemas de Copihue en Flor conectados correctamente.", DATOS_PROYECTO);

  const botones = document.querySelectorAll(".nav-btn");
  const vistas = document.querySelectorAll(".visita");

  botones.forEach((boton) => {
    boton.addEventListener("click",() => {
      
      botones.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
    
      vistas.forEach((v) => v.classList.remove("activa"));
  
      const destino = boton.dataset.vista;
      const seccion = document.getElementById(`vista-${destino}`);
      if (seccion) {
      seccion.classList.add("activa");
      }
    });
  });
});
