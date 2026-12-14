// Ejercicio 8: select con los personajes de Juego de Tronos (API de thronesapi.com).
// Campos usados: fullName (texto de la opción) e imageUrl (imagen que se muestra).

const URL_PERSONAJES = 'https://thronesapi.com/api/v2/Characters';

const selectPersonajes = document.querySelector('#character-list');
const imagenPersonaje = document.querySelector('.character-image');

// Cargo la lista, creo una opción por personaje y muestro la imagen del primero.
async function cargarPersonajes() {
  try {
    const respuesta = await fetch(URL_PERSONAJES);
    // fetch no falla con errores HTTP (404, 500...): compruebo el estado yo mismo.
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const personajes = await respuesta.json();

    for (const personaje of personajes) {
      const opcion = document.createElement('option');
      opcion.textContent = personaje.fullName;
      // Guardo la URL de la imagen en value para leerla al cambiar la selección.
      opcion.value = personaje.imageUrl;
      selectPersonajes.appendChild(opcion);
    }

    imagenPersonaje.src = selectPersonajes.value;
  } catch (error) {
    console.error('No se pudo cargar la lista de personajes', error);
  }
}

// Al elegir otro personaje, cambio la imagen por la de la opción seleccionada.
selectPersonajes.addEventListener('change', () => {
  imagenPersonaje.src = selectPersonajes.value;
});

cargarPersonajes();
