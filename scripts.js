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

    const formularioBuzon = document.getElementById('formulario-buzon');
    const estadoEnvio = document.getElementById('estado-envio');
    const btnEnviar = document.getElementById('btn-enviar');

    if (formularioBuzon && btnEnviar) {
        const inputNombre = document.getElementById('nombre');
        const inputCorreo = document.getElementById('correo');
        const selectCategoria = document.getElementById('categoria');
        const textareaMensaje = document.getElementById('mensaje');

        const errorNombre = document.getElementById('error-nombre');
        const errorCorreo = document.getElementById('error-correo');
        const errorVeredicto = document.getElementById('error-veredicto');
        const errorCategoria = document.getElementById('error-categoria');
        const errorMensaje = document.getElementById('error-mensaje');

        const fondoModal = document.createElement('div');
        fondoModal.style.cssText = 'position:fixed;inset:0;background:rgba(15,15,18,0.72);display:none;align-items:center;justify-content:center;padding:1.25rem;z-index:9999;backdrop-filter:blur(3px);';

        const cajaModal = document.createElement('div');
        cajaModal.setAttribute('role', 'dialog');
        cajaModal.setAttribute('aria-modal', 'true');
        cajaModal.style.cssText = 'background:#fbf9f5;color:#1c1b18;max-width:440px;width:100%;padding:2rem;border-radius:12px;border:1px solid #dfd8cc;box-shadow:0 20px 45px rgba(0,0,0,0.28);text-align:center;font-family:Inter,sans-serif;';

        const etiquetaModal = document.createElement('span');
        etiquetaModal.textContent = 'BUZÓN DE LA GAVETA';
        etiquetaModal.style.cssText = 'display:inline-block;font-size:0.72rem;font-weight:700;letter-spacing:0.12em;color:#8c5a32;margin-bottom:0.6rem;';

        const tituloModal = document.createElement('h3');
        tituloModal.textContent = 'Nota guardada en el buzón';
        tituloModal.style.cssText = 'font-family:"Playfair Display",serif;font-size:1.55rem;margin:0 0 0.75rem 0;color:#181715;';

        const textoModal = document.createElement('p');
        textoModal.style.cssText = 'font-size:0.95rem;line-height:1.6;color:#4a463f;margin:0 0 1.5rem 0;';

        const btnCerrarModal = document.createElement('button');
        btnCerrarModal.type = 'button';
        btnCerrarModal.textContent = 'Entendido';
        btnCerrarModal.className = 'boton-principal';
        btnCerrarModal.style.cssText = 'cursor:pointer;border:none;padding:0.75rem 1.6rem;border-radius:6px;font-weight:600;';

        cajaModal.append(etiquetaModal, tituloModal, textoModal, btnCerrarModal);
        fondoModal.appendChild(cajaModal);
        document.body.appendChild(fondoModal);

        function abrirModal(nombreUsuario) {
            textoModal.textContent = `Gracias, ${nombreUsuario}. Tu mensaje fue enviado correctamente al buzón de Crónicas al paso.`;
            fondoModal.style.display = 'flex';
            btnCerrarModal.focus();
        }

        function cerrarModal() {
            fondoModal.style.display = 'none';
        }

        btnCerrarModal.addEventListener('click', cerrarModal);
        fondoModal.addEventListener('click', (e) => {
            if (e.target === fondoModal) cerrarModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && fondoModal.style.display === 'flex') cerrarModal();
        });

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
            if (estadoEnvio) estadoEnvio.textContent = '';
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
                abrirModal(nombre);
                formularioBuzon.reset();
            }
        });
    }
});