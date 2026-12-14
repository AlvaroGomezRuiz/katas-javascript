// Ejercicio 7: filter y reduce para calcular la media de los RPG.

const videogames = [
  { name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5 },
  { name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5 },
  { name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8 },
  { name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5 },
  { name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5 },
  { name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10 },
];

// 7.1: juegos cuyo array de géneros incluye "RPG"
const videojuegosRpg = videogames.filter((game) => game.genders.includes('RPG'));

// 7.2: media de sus puntuaciones. Si no hay ningún RPG, devuelvo 0 para no dividir entre 0.
const mediaRpg =
  videojuegosRpg.length === 0
    ? 0
    : videojuegosRpg.reduce((total, game) => total + game.score, 0) / videojuegosRpg.length;
