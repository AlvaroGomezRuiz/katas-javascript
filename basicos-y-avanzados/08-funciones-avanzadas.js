// Ejercicios 32 a 42: funciones con objetos, búsquedas, fechas, azar y manipulación de arrays.

// Ejercicio 32: miembro más antiguo de los X-Men.
// En caso de empate, devuelvo el primero que encuentro. Con lista vacía devuelvo undefined.
function findOldestXMen(xMen) {
  let miembroMasAntiguo;
  for (const member of xMen) {
    if (miembroMasAntiguo === undefined || member.year < miembroMasAntiguo.year) {
      miembroMasAntiguo = member;
    }
  }
  return miembroMasAntiguo;
}

const xMen = [
  { name: "Wolverine", year: 1974 },
  { name: "Cyclops", year: 1963 },
  { name: "Storm", year: 1975 },
  { name: "Phoenix", year: 1963 },
  { name: "Beast", year: 1963 },
  { name: "Gambit", year: 1990 },
  { name: "Nightcrawler", year: 1975 },
  { name: "Magneto", year: 1963 },
  { name: "Professor X", year: 1963 },
  { name: "Mystique", year: 1978 },
];
console.log(findOldestXMen(xMen));

// Ejercicio 33: capital de un país.
// Compruebo las claves con Object.keys para que un país como "constructor" no devuelva
// una propiedad heredada del objeto.
const capitals = {
  Spain: "Madrid",
  France: "Paris",
  Italy: "Rome",
  Germany: "Berlin",
  Portugal: "Lisbon",
  Poland: "Warsaw",
  Greece: "Athens",
  Austria: "Vienna",
  Hungary: "Budapest",
  Ireland: "Dublin",
};

function getCapital(country) {
  if (!Object.keys(capitals).includes(country)) {
    return `No hay capital registrada para ${country}`;
  }
  return capitals[country];
}
console.log(getCapital("Spain"));
console.log(getCapital("Peru"));

// Ejercicio 34: duración media de las películas. Con lista vacía devuelvo 0.
function averageMovieDuration(movies) {
  if (movies.length === 0) {
    return 0;
  }
  let duracionTotal = 0;
  for (const movie of movies) {
    duracionTotal += movie.duration;
  }
  return duracionTotal / movies.length;
}

const movies = [
  { title: "Inception", duration: 148 },
  { title: "The Dark Knight", duration: 152 },
  { title: "Interstellar", duration: 169 },
  { title: "Dunkirk", duration: 106 },
  { title: "The Prestige", duration: 130 },
  { title: "Memento", duration: 113 },
  { title: "Batman Begins", duration: 140 },
  { title: "The Dark Knight Rises", duration: 164 },
  { title: "Tenet", duration: 150 },
  { title: "Insomnia", duration: 118 },
];
console.log(averageMovieDuration(movies));

// Ejercicio 35: mutantes con un poder concreto.
// Devuelvo un mensaje con todos los mutantes que tienen ese poder, o un aviso si no hay ninguno.
function findMutantByPower(mutants, power) {
  const nombresEncontrados = [];
  for (const mutant of mutants) {
    if (mutant.power === power) {
      nombresEncontrados.push(mutant.name);
    }
  }
  if (nombresEncontrados.length === 0) {
    return `Ningún mutante tiene el poder ${power}`;
  }
  return `Mutantes con el poder ${power}: ${nombresEncontrados.join(", ")}`;
}

const mutants = [
  { name: "Wolverine", power: "regeneration" },
  { name: "Magneto", power: "magnetism" },
  { name: "Professor X", power: "telepathy" },
  { name: "Jean Grey", power: "telekinesis" },
  { name: "Rogue", power: "power absorption" },
  { name: "Storm", power: "weather manipulation" },
  { name: "Mystique", power: "shape-shifting" },
  { name: "Beast", power: "superhuman strength" },
  { name: "Colossus", power: "steel skin" },
  { name: "Nightcrawler", power: "teleportation" },
];
console.log(findMutantByPower(mutants, "steel skin"));
console.log(findMutantByPower(mutants, "invisibility"));

// Ejercicio 36: edad aproximada de los actores.
// No tengo mes ni día de nacimiento, así que calculo año actual menos año de nacimiento.
function calculateActorsAges(actors) {
  const anioActual = new Date().getFullYear();
  const actoresConEdad = [];
  for (const actor of actors) {
    actoresConEdad.push({ name: actor.name, age: anioActual - actor.born });
  }
  return actoresConEdad;
}

const actors = [
  { name: "Leonardo DiCaprio", born: 1974 },
  { name: "Tom Hanks", born: 1956 },
  { name: "Meryl Streep", born: 1949 },
  { name: "Brad Pitt", born: 1963 },
  { name: "Johnny Depp", born: 1963 },
  { name: "Scarlett Johansson", born: 1984 },
  { name: "Jennifer Lawrence", born: 1990 },
  { name: "Denzel Washington", born: 1954 },
  { name: "Morgan Freeman", born: 1937 },
  { name: "Cate Blanchett", born: 1969 },
];
console.log(calculateActorsAges(actors));

// Ejercicio 37: categorías distintas de todas las películas, en orden de aparición
const moviesWithCategories = [
  { title: "Bracula: Condemor II", duration: 192, categories: ["comedia", "aventura"] },
  { title: "Spider-Man: No Way Home", duration: 122, categories: ["aventura", "acción"] },
  { title: "The Voices", duration: 223, categories: ["comedia", "thriller"] },
  { title: "Shrek", duration: 111, categories: ["comedia", "aventura", "animación"] },
];
const categorias = [];
for (const movie of moviesWithCategories) {
  for (const categoria of movie.categories) {
    if (!categorias.includes(categoria)) {
      categorias.push(categoria);
    }
  }
}
console.log(categorias);

// Ejercicio 38: media del volumen de todos los sonidos favoritos de todos los usuarios.
// Cada sonido cuenta como una entrada, aunque se repita entre usuarios.
const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];
let volumenTotal = 0;
let numeroSonidos = 0;
for (const user of users) {
  for (const soundName in user.favoritesSounds) {
    volumenTotal += user.favoritesSounds[soundName].volume;
    numeroSonidos++;
  }
}
const mediaVolumen = volumenTotal / numeroSonidos;
console.log(mediaVolumen);

// Ejercicio 39: cuántas veces aparece cada sonido como favorito.
// Compruebo las claves con Object.keys para que un nombre como "constructor" no encuentre una propiedad heredada.
const usuariosSonidos = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];
const vecesPorSonido = {};
for (const usuario of usuariosSonidos) {
  for (const soundName in usuario.favoritesSounds) {
    if (Object.keys(vecesPorSonido).includes(soundName)) {
      vecesPorSonido[soundName]++;
    } else {
      vecesPorSonido[soundName] = 1;
    }
  }
}
console.log(vecesPorSonido);

// Ejercicio 40: posición de un texto en un array y eliminación con splice.
function findArrayIndex(array, text) {
  for (let posicion = 0; posicion < array.length; posicion++) {
    if (array[posicion] === text) {
      return posicion;
    }
  }
  return -1;
}

// Uso findArrayIndex. Si el texto no está, devuelvo el array sin cambios.
function removeItem(array, text) {
  const posicion = findArrayIndex(array, text);
  if (posicion !== -1) {
    array.splice(posicion, 1);
  }
  return array;
}

const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];
console.log(findArrayIndex(mainCharacters, "Han Solo"));
console.log(findArrayIndex(mainCharacters, "Yoda"));
console.log(removeItem(mainCharacters, "Leia"));
console.log(removeItem(mainCharacters, "Yoda"));

// Ejercicio 41: tirada de dado con el número de caras como parámetro.
// Math.random() da un valor en [0, 1). Multiplicado por las caras y redondeado hacia abajo, da de 0 a caras - 1; sumo 1.
function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}
console.log(rollDice(6));
console.log(rollDice(20));

// Ejercicio 42: intercambio dos posiciones de un array.
// Modifico el array original y lo devuelvo. Si algún índice no existe, lo devuelvo sin cambios.
function swap(array, indexA, indexB) {
  const existeA = indexA >= 0 && indexA < array.length;
  const existeB = indexB >= 0 && indexB < array.length;
  if (!existeA || !existeB) {
    return array;
  }
  const temporal = array[indexA];
  array[indexA] = array[indexB];
  array[indexB] = temporal;
  return array;
}

const fantasticFour = ["La antorcha humana", "Mr. Fantástico", "La mujer invisible", "La cosa"];
console.log(swap(fantasticFour, 0, 3));
