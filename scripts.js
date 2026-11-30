document.addEventListener('DOMContentLoaded', () => {
    const diapositivas = document.querySelectorAll('.diapositiva');
    const puntos = document.querySelectorAll('.punto');
    const btnAnterior = document.getElementById('btn-anterior');
    const btnSiguiente = document.getElementById('btn-siguiente');

    if (diapositivas.length > 0 && btnAnterior && btnSiguiente) {
        let indiceActual = 0;

        function mostrarDiapositiva(nuevoIndice) {
            if (nuevoIndice < 0) {
                indiceActual = diapositivas.length - 1;
            } else if (nuevoIndice >= diapositivas.length) {
                indiceActual = 0;
            } else {
                indiceActual = nuevoIndice;
            }

            diapositivas.forEach((slide, i) => {
                slide.classList.toggle('activa', i === indiceActual);
            });

            puntos.forEach((punto, i) => {
                punto.classList.toggle('activo', i === indiceActual);
            });
        }

        btnAnterior.addEventListener('click', () => {
            mostrarDiapositiva(indiceActual - 1);
        });

        btnSiguiente.addEventListener('click', () => {
            mostrarDiapositiva(indiceActual + 1);
        });

        puntos.forEach((punto) => {
            punto.addEventListener('click', () => {
                const indice = parseInt(punto.getAttribute('data-indice'), 10);
                mostrarDiapositiva(indice);
            });
        });

        setInterval(() => {
            mostrarDiapositiva(indiceActual + 1);
        }, 6500);
    }
});

const formularioBuzon = document.getElementById('formulario-buzon');
    const estadoEnvio = document.getElementById('estado-envio');
    const btnEnviar = document.getElementById('btn-enviar');

    if (formularioBuzon && estadoEnvio && btnEnviar) {
        const inputNombre = document.getElementById('nombre');
        const inputCorreo = document.getElementById('correo');
        const selectCategoria = document.getElementById('categoria');
        const textareaMensaje = document.getElementById('mensaje');

        const errorNombre = document.getElementById('error-nombre');
        const errorCorreo = document.getElementById('error-correo');
        const errorVeredicto = document.getElementById('error-veredicto');
        const errorCategoria = document.getElementById('error-categoria');
        const errorMensaje = document.getElementById('error-mensaje');

        function limpiarError(campo, span) {
            if (campo) campo.classList.remove('campo-invalido');
            if (span) span.textContent = '';
        }

        function marcarError(campo, span, texto) {
            if (campo) campo.classList.add('campo-invalido');
            if (span) span.textContent = texto;
        }

        inputNombre.addEventListener('input', () => limpiarError(inputNombre, errorNombre));
        inputCorreo.addEventListener('input', () => limpiarError(inputCorreo, errorCorreo));
        selectCategoria.addEventListener('change', () => limpiarError(selectCategoria, errorCategoria));
        textareaMensaje.addEventListener('input', () => limpiarError(textareaMensaje, errorMensaje));
        formularioBuzon.querySelectorAll('input[name="veredicto"]').forEach((radio) => {
            radio.addEventListener('change', () => {
                errorVeredicto.textContent = '';
            });
        });

        formularioBuzon.addEventListener('submit', (evento) => {
            evento.preventDefault();
            estadoEnvio.textContent = '';
            let esValido = true;

            const nombre = inputNombre.value.trim();
            const correo = inputCorreo.value.trim();
            const categoria = selectCategoria.value;
            const mensaje = textareaMensaje.value.trim();
            const veredicto = formularioBuzon.querySelector('input[name="veredicto"]:checked');
            const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nombre.length < 2) {
                marcarError(inputNombre, errorNombre, 'Ingresa tu nombre o apodo.');
                esValido = false;
            }

            if (!patronCorreo.test(correo)) {
                marcarError(inputCorreo, errorCorreo, 'Ingresa un correo válido.');
                esValido = false;
            }

            if (!veredicto) {
                errorVeredicto.textContent = 'Selecciona una opción.';
                esValido = false;
            }

            if (!categoria) {
                marcarError(selectCategoria, errorCategoria, 'Elige un motivo.');
                esValido = false;
            }

            if (mensaje.length < 8) {
                marcarError(textareaMensaje, errorMensaje, 'Escribe un mensaje (mínimo 8 caracteres).');
                esValido = false;
            }

            if (esValido) {
                estadoEnvio.textContent = 'Enviado.';
                btnEnviar.textContent = 'Enviado';
                formularioBuzon.reset();

                setTimeout(() => {
                    btnEnviar.textContent = 'Enviar';
                }, 3000);
            }
        });
    }
