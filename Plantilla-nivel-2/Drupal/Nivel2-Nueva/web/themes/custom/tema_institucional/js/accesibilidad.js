// Panel flotante de accesibilidad web con persistencia en localStorage
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // Solo se activa si el bloque del botón está habilitado en Drupal
    const boton = document.querySelector(".boton-accesibilidad");
    if (!boton) return;

    // Construcción dinámica del panel desplegable de opciones
    const panel = document.createElement("div");
    panel.className = "panel-accesibilidad";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Menú de Accesibilidad");
    panel.innerHTML = `
      <div class="panel-acc-header">
        <span>Accesibilidad</span>
        <button type="button" class="panel-acc-cerrar" aria-label="Cerrar">&times;</button>
      </div>
      <div class="panel-acc-body">
        <div class="panel-acc-grupo-texto">
          <button type="button" id="acc-disminuir" title="Disminuir texto">A-</button>
          <button type="button" id="acc-aumentar" title="Aumentar texto">A+</button>
        </div>
        <button type="button" class="panel-acc-opcion" data-clase="acc-alto-contraste">Alto Contraste</button>
        <button type="button" class="panel-acc-opcion" data-clase="acc-escala-grises">Escala de Grises</button>
        <button type="button" class="panel-acc-opcion" data-clase="acc-subrayar-enlaces">Subrayar Enlaces</button>
        <button type="button" class="panel-acc-opcion" data-clase="acc-fuente-legible">Fuente Legible</button>
        <button type="button" id="acc-reset" class="panel-acc-reset">Restablecer todo</button>
      </div>
    `;
    document.body.appendChild(panel);

    // Restaura la escala de tipografía guardada previamente por el usuario
    let escalaTexto = parseInt(localStorage.getItem("acc_escala") || "100", 10);
    const aplicarEscala = () => {
      document.documentElement.style.fontSize = escalaTexto + "%";
      localStorage.setItem("acc_escala", escalaTexto);
    };
    if (escalaTexto !== 100) aplicarEscala();

    // Restaura y gestiona los modos visuales (alto contraste, grises, enlaces, fuente)
    const botonesOpcion = panel.querySelectorAll(".panel-acc-opcion");
    botonesOpcion.forEach((btn) => {
      const clase = btn.dataset.clase;
      if (localStorage.getItem(clase) === "1") {
        document.body.classList.add(clase);
        btn.classList.add("is-active");
      }
      btn.addEventListener("click", () => {
        const activo = document.body.classList.toggle(clase);
        btn.classList.toggle("is-active", activo);
        localStorage.setItem(clase, activo ? "1" : "0");
      });
    });

    // Apertura y cierre del panel al hacer clic en el botón flotante o la equis
    boton.addEventListener("click", () => {
      panel.classList.toggle("is-open");
    });

    panel.querySelector(".panel-acc-cerrar").addEventListener("click", () => {
      panel.classList.remove("is-open");
    });

    // Control del tamaño de fuente (rango permitido entre 80% y 130%)
    panel.querySelector("#acc-aumentar").addEventListener("click", () => {
      if (escalaTexto < 130) {
        escalaTexto += 10;
        aplicarEscala();
      }
    });

    panel.querySelector("#acc-disminuir").addEventListener("click", () => {
      if (escalaTexto > 80) {
        escalaTexto -= 10;
        aplicarEscala();
      }
    });

    // Limpia todas las clases activas y borra las preferencias guardadas
    panel.querySelector("#acc-reset").addEventListener("click", () => {
      escalaTexto = 100;
      document.documentElement.style.fontSize = "";
      localStorage.removeItem("acc_escala");
      botonesOpcion.forEach((btn) => {
        const clase = btn.dataset.clase;
        document.body.classList.remove(clase);
        btn.classList.remove("is-active");
        localStorage.removeItem(clase);
      });
    });
  });
})();
