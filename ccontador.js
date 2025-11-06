
let contador = 0;

const display = document.getElementById('contador');
const btnMas = document.getElementById('incrementar');
const btnMenos = document.getElementById('decrementar');

btnMas.addEventListener('click', function() {
    if (contador < 10) {
        contador++;
        actualizarContador();
    };
});

btnMenos.addEventListener('click', function() {
    if (contador > 0) {
        contador--;
        actualizarContador();
    };
});

function actualizarContador() {
    display.textContent = contador;

    if (contador === 1) {
        display.classList.add('rojo');
    } else {
        display.classList.remove('rojo');
    };
    
    if (contador === 10) {
        display.classList.add('diez');
    } else {
        display.classList.remove('diez');
};
};

