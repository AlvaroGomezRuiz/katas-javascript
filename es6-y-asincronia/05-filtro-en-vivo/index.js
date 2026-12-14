// Ejercicio 5: filtro en vivo con el evento input.

const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' },
];

const inputFiltro = document.querySelector('[data-function="toFilterStreamers"]');

// Cada vez que cambia el texto, filtro los streamers cuyo nombre contiene lo escrito.
// Paso ambos textos a minúsculas para que no importen las mayúsculas.
inputFiltro.addEventListener('input', () => {
  const textoBuscado = inputFiltro.value.toLowerCase();
  const streamersFiltrados = streamers.filter((streamer) =>
    streamer.name.toLowerCase().includes(textoBuscado),
  );
  console.log(streamersFiltrados);
});
