// Ejercicio 9: Pokémon aleatorio de la primera generación (del 1 al 151) con PokeAPI.
// Campos usados: sprites.front_default (imagen) y name (texto alternativo).

const NUMERO_MAXIMO_GENERACION_1 = 151;
const imagenPokemon = document.querySelector('.random-image');

async function mostrarPokemonAleatorio() {
  // Math.random() devuelve un valor entre 0 y 1 (sin incluir 1).
  // Multiplicado por 151 y redondeado hacia abajo da de 0 a 150, así que sumo 1.
  const numeroPokemon = Math.floor(Math.random() * NUMERO_MAXIMO_GENERACION_1) + 1;

  try {
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${numeroPokemon}`);
    // Igual que en el 8: un 404 o un 500 no lanza error en fetch, así que lo compruebo.
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const pokemon = await respuesta.json();

    // Muestro la imagen frontal; PokeAPI ofrece más imágenes en el mismo objeto sprites.
    imagenPokemon.src = pokemon.sprites.front_default;
    imagenPokemon.alt = pokemon.name;
  } catch (error) {
    console.error('No se pudo cargar el Pokémon', error);
  }
}

mostrarPokemonAleatorio();
