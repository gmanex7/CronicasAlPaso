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