// Array para almacenar los elementos de la lista
let lista = [];

// Obtener referencias a los elementos del DOM
const formulario = document.getElementById('formulario');
const textoEntrada = document.getElementById('textoEntrada');
const listaElementos = document.getElementById('listaElementos');
const elementosActuales = document.getElementById('elementosActuales');
const totalElementos = document.getElementById('totalElementos');
const mensajeError = document.getElementById('mensajeError');

// Referencias a los nuevos botones
const btnEliminarPrimero = document.getElementById('btnEliminarPrimero');
const btnEliminarUltimo = document.getElementById('btnEliminarUltimo');
const btnOrdenar = document.getElementById('btnOrdenar');

// Función para actualizar la visualización de la lista
function actualizarVisualizacion() {
    // Actualizar la lista ul
    listaElementos.innerHTML = lista.map(item => `<li>${item}</li>`).join('');
    
    // Actualizar el contenedor dinámico
    elementosActuales.innerHTML = lista.map(item => `<p>${item}</p>`).join('');
    
    // Actualizar el contador
    totalElementos.textContent = lista.length;
}

// Función para mostrar mensaje de error
function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.style.display = 'block';
    setTimeout(() => {
        mensajeError.textContent = '';
        mensajeError.style.display = 'none';
    }, 3000); // El mensaje desaparecerá después de 3 segundos
}

// Manejar el envío del formulario
formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevenir el envío del formulario
    
    const texto = textoEntrada.value.trim();
    
    // Validación del campo
    if (texto === '') {
        mostrarError('El campo no puede estar vacío');
        return;
    }
    
    // Validación de longitud mínima
    if (texto.length < 3) {
        mostrarError('El texto debe tener al menos 3 caracteres');
        return;
    }
    
    // Si pasa las validaciones
    lista.push(texto);
    textoEntrada.value = '';
    mensajeError.style.display = 'none';
    actualizarVisualizacion();
});

// Función para mostrar mensaje de operación
function mostrarMensajeOperacion(mensaje) {
    mensajeError.style.color = 'green';
    mostrarError(mensaje);
    mensajeError.style.color = 'red';
}

// Eliminar primer elemento (shift)
btnEliminarPrimero.addEventListener('click', () => {
    if (lista.length === 0) {
        mostrarError('La lista está vacía');
        return;
    }
    const eliminado = lista.shift();
    mostrarMensajeOperacion(`Se eliminó "${eliminado}" del inicio de la lista`);
    actualizarVisualizacion();
});

// Eliminar último elemento (pop)
btnEliminarUltimo.addEventListener('click', () => {
    if (lista.length === 0) {
        mostrarError('La lista está vacía');
        return;
    }
    const eliminado = lista.pop();
    mostrarMensajeOperacion(`Se eliminó "${eliminado}" del final de la lista`);
    actualizarVisualizacion();
});

// Ordenar lista alfabéticamente (sort)
btnOrdenar.addEventListener('click', () => {
    if (lista.length < 2) {
        mostrarError('Se necesitan al menos 2 elementos para ordenar');
        return;
    }
    lista.sort((a, b) => a.localeCompare(b));
    mostrarMensajeOperacion('Lista ordenada alfabéticamente');
    actualizarVisualizacion();
});