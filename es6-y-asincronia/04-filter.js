// Ejercicio 4: filter para quedarme con los elementos que cumplen una condición.

// 4.1: edades mayores de 18
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const mayoresDe18 = ages.filter((age) => age > 18);

// 4.2: edades pares. Un número es par si al dividirlo entre 2 el resto es 0.
const edadesPares = ages.filter((age) => age % 2 === 0);

// 4.3 - 4.5: streamers de ejemplo
const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' },
];

// 4.3: streamers que juegan a League of Legends
const streamersLoL = streamers.filter(
  (streamer) => streamer.gameMorePlayed === 'League of Legends',
);

// 4.4: streamers cuyo nombre contiene la letra "u"
const streamersConU = streamers.filter((streamer) => streamer.name.includes('u'));

// 4.5: streamers cuyo juego contiene "Legends". Si tienen más de 35 años, paso su juego a mayúsculas.
// Creo un objeto nuevo con spread para no modificar el array original.
const streamersLegends = streamers
  .filter((streamer) => streamer.gameMorePlayed.includes('Legends'))
  .map((streamer) =>
    streamer.age > 35
      ? { ...streamer, gameMorePlayed: streamer.gameMorePlayed.toUpperCase() }
      : streamer,
  );
