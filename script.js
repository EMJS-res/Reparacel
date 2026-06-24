document.addEventListener('DOMContentLoaded', () => {
    const accordions = document.getElementsByClassName("accordion");

    for (let i = 0; i < accordions.length; i++) {
        accordions[i].addEventListener("click", function() {
            // Alterna la clase activa para el diseño del botón
            this.classList.toggle("active");
            
            // Controla el panel subsiguiente
            const panel = this.nextElementSibling;
            
            if (panel.style.maxHeight) {
                // Si ya está abierto, lo colapsa limpiando el maxHeight
                panel.style.maxHeight = null;
            } else {
                // Si está cerrado, calcula dinámicamente la altura total de su contenido para expandirlo de forma fluida
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    }
});

// --- FILTRO ANTI-SPAM CON VENTANA NEÓN ---
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    const modal = document.getElementById('spamModal');
    const questionEl = document.getElementById('spamQuestion');
    const inputEl = document.getElementById('spamAnswer');
    const errorEl = document.getElementById('spamError');
    const btnVerify = document.getElementById('spamVerify');
    const btnCancel = document.getElementById('spamCancel');
    
    let respuestaCorrecta = 0;
    let enlaceDestino = '';

    // Al hacer clic en CUALQUIER botón de WhatsApp
    whatsappButtons.forEach(boton => {
        boton.addEventListener('click', function(evento) {
            evento.preventDefault(); // Detiene el clic
            enlaceDestino = this.href; // Guarda a dónde iba el usuario

            // Genera la matemática (Ej: 3 + 2)
            const num1 = Math.floor(Math.random() * 5) + 1;
            const num2 = Math.floor(Math.random() * 5) + 1;
            respuestaCorrecta = num1 + num2;
            
            // Llena la ventana emergente con los datos
            questionEl.textContent = `Demuestra que no eres un robot resolviendo esto: ${num1} + ${num2}`;
            inputEl.value = '';
            errorEl.style.display = 'none'; // Oculta errores previos
            
            // Muestra la ventana
            modal.classList.add('active');
            inputEl.focus(); // Pone el cursor directo en la cajita
        });
    });

    // Función que verifica si el usuario escribió el número correcto
    function verificarRespuesta() {
        if (parseInt(inputEl.value) === respuestaCorrecta) {
            // Si está bien, cierra la ventana y abre el WhatsApp
            modal.classList.remove('active');
            window.open(enlaceDestino, '_blank');
        } else {
            // Si está mal, muestra el mensaje de error y borra el input
            errorEl.style.display = 'block';
            inputEl.value = '';
            inputEl.focus();
        }
    }

    // Botón de Verificar
    btnVerify.addEventListener('click', verificarRespuesta);
    
    // Si presiona la tecla "Enter" también verifica
    inputEl.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            verificarRespuesta();
        }
    });

    // Botón de Cancelar (Cierra la ventana sin hacer nada)
    btnCancel.addEventListener('click', () => {
        modal.classList.remove('active');
    });
