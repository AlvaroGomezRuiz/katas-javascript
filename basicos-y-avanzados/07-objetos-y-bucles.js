// Ejercicios 23 a 31: arrays de objetos con bucles, acumuladores y agrupaciones.

// Ejercicio 23: películas por duración.
// Pequeñas: menos de 100 min. Medianas: de 100 a 200 min, ambos incluidos. Grandes: más de 200 min.
const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];
const peliculasPequenas = [];
const peliculasMedianas = [];
const peliculasGrandes = [];
for (const movie of movies) {
  if (movie.durationInMinutes < 100) {
    peliculasPequenas.push(movie);
  } else if (movie.durationInMinutes <= 200) {
    peliculasMedianas.push(movie);
  } else {
    peliculasGrandes.push(movie);
  }
}
console.log(peliculasPequenas);
console.log(peliculasMedianas);
console.log(peliculasGrandes);

// Ejercicio 24: personajes humanos de Star Wars
const characters = [
  { name: "Luke Skywalker", species: "Human" },
  { name: "Darth Vader", species: "Human" },
  { name: "Chewbacca", species: "Wookiee" },
  { name: "Leia Organa", species: "Human" },
  { name: "R2-D2", species: "Droid" },
  { name: "C-3PO", species: "Droid" },
  { name: "Obi-Wan Kenobi", species: "Human" },
  { name: "Yoda", species: "Unknown" },
  { name: "Han Solo", species: "Human" },
];
const humanCharacters = [];
for (const character of characters) {
  if (character.species === "Human") {
    humanCharacters.push(character);
  }
}
console.log(humanCharacters);

// Ejercicio 25: películas anteriores al año 2000 y desde 2000 (incluido)
const moviesByYear = [
  { title: "The Matrix", releaseYear: 1999 },
  { title: "Star Wars: Episode IV – A New Hope", releaseYear: 1977 },
  { title: "Inception", releaseYear: 2010 },
  { title: "Jurassic Park", releaseYear: 1993 },
  { title: "The Shawshank Redemption", releaseYear: 1994 },
  { title: "Pulp Fiction", releaseYear: 1994 },
  { title: "Avatar", releaseYear: 2009 },
  { title: "The Dark Knight", releaseYear: 2008 },
  { title: "Fight Club", releaseYear: 1999 },
  { title: "Forrest Gump", releaseYear: 1994 },
];
let peliculasAntesDe2000 = 0;
let peliculasDesde2000 = 0;
for (const movie of moviesByYear) {
  if (movie.releaseYear < 2000) {
    peliculasAntesDe2000++;
  } else {
    peliculasDesde2000++;
  }
}
console.log("Antes de 2000: " + peliculasAntesDe2000);
console.log("Desde 2000: " + peliculasDesde2000);

// Ejercicio 26: playlist de rock de más de 5 minutos
const songs = [
  { title: "Bohemian Rhapsody", genre: "Rock", duration: 5.55 },
  { title: "Stairway to Heaven", genre: "Rock", duration: 7.58 },
  { title: "Billie Jean", genre: "Pop", duration: 4.54 },
  { title: "Hotel California", genre: "Rock", duration: 6.31 },
  { title: "Sweet Child o Mine", genre: "Rock", duration: 5.56 },
  { title: "Smells Like Teen Spirit", genre: "Rock", duration: 5.01 },
  { title: "Comfortably Numb", genre: "Rock", duration: 6.23 },
  { title: "Wish You Were Here", genre: "Rock", duration: 5.34 },
  { title: "Black Dog", genre: "Rock", duration: 4.54 },
  { title: "Thunderstruck", genre: "Rock", duration: 4.52 },
  { title: "Crazy Love", genre: "Pop", duration: 3.52 },
];
const rockPlaylist = [];
for (const song of songs) {
  if (song.genre === "Rock" && song.duration > 5) {
    rockPlaylist.push(song);
  }
}
console.log(rockPlaylist);

// Ejercicio 27: dibujo animado más antiguo.
// Si la lista está vacía, devuelvo "" como nombre.
const cartoons = [
  { name: "Bugs Bunny", debut: 1938 },
  { name: "SpongeBob SquarePants", debut: 1999 },
  { name: "Tom and Jerry", debut: 1940 },
  { name: "Mickey Mouse", debut: 1928 },
  { name: "Scooby-Doo", debut: 1969 },
  { name: "The Flintstones", debut: 1960 },
  { name: "Batman: The Animated Series", debut: 1992 },
  { name: "The Simpsons", debut: 1989 },
  { name: "Pokémon", debut: 1997 },
  { name: "Dexter's Laboratory", debut: 1996 },
];
let dibujoMasAntiguo = null;
for (const cartoon of cartoons) {
  if (dibujoMasAntiguo === null || cartoon.debut < dibujoMasAntiguo.debut) {
    dibujoMasAntiguo = cartoon;
  }
}
const nombreDibujoMasAntiguo = dibujoMasAntiguo === null ? "" : dibujoMasAntiguo.name;
console.log(nombreDibujoMasAntiguo);

// Ejercicio 28: suma de las duraciones de los álbumes de rock. No redondeo el resultado.
const albums = [
  { title: "Led Zeppelin IV", genre: "Rock", duration: 42.19 },
  { title: "The Dark Side of the Moon", genre: "Rock", duration: 42.49 },
  { title: "Back in Black", genre: "Rock", duration: 42.11 },
  { title: "Hotel California", genre: "Rock", duration: 43.08 },
  { title: "Abbey Road", genre: "Rock", duration: 47.23 },
  { title: "Thriller", genre: "Pop", duration: 42.19 },
  { title: "A Night at the Opera", genre: "Rock", duration: 43.08 },
  { title: "The Wall", genre: "Rock", duration: 81.0 },
  { title: "Born to Run", genre: "Rock", duration: 39.26 },
  { title: "The Joshua Tree", genre: "Rock", duration: 50.11 },
];
let duracionTotalRock = 0;
for (const album of albums) {
  if (album.genre === "Rock") {
    duracionTotalRock += album.duration;
  }
}
console.log(duracionTotalRock);

// Ejercicio 29: películas de Star Wars agrupadas por década.
// La clave es la década con sufijo "s", por ejemplo "1970s".
const starWarsMovies = [
  { title: "A New Hope", releaseYear: 1977 },
  { title: "The Empire Strikes Back", releaseYear: 1980 },
  { title: "Return of the Jedi", releaseYear: 1983 },
  { title: "The Phantom Menace", releaseYear: 1999 },
  { title: "Attack of the Clones", releaseYear: 2002 },
  { title: "Revenge of the Sith", releaseYear: 2005 },
  { title: "The Force Awakens", releaseYear: 2015 },
  { title: "The Last Jedi", releaseYear: 2017 },
  { title: "The Rise of Skywalker", releaseYear: 2019 },
  { title: "Rogue One", releaseYear: 2016 },
  { title: "Solo", releaseYear: 2018 },
];
const peliculasPorDecada = {};
for (const movie of starWarsMovies) {
  const decada = `${Math.floor(movie.releaseYear / 10) * 10}s`;
  if (peliculasPorDecada[decada] === undefined) {
    peliculasPorDecada[decada] = [];
  }
  peliculasPorDecada[decada].push(movie);
}
console.log(peliculasPorDecada);

// Ejercicio 30: canciones agrupadas por género.
// Las claves son nombres de géneros; compruebo las claves propias con Object.keys
// para que un género como "constructor" no encuentre una propiedad heredada.
const tracks = [
  { title: "Enter Sandman", genre: "Metal" },
  { title: "Back in Black", genre: "Rock" },
  { title: "Bohemian Rhapsody", genre: "Rock" },
  { title: "Blinding Lights", genre: "Pop" },
  { title: "Old Town Road", genre: "Country" },
  { title: "Smells Like Teen Spirit", genre: "Grunge" },
  { title: "Bad Guy", genre: "Pop" },
  { title: "Thunderstruck", genre: "Rock" },
  { title: "Hotel California", genre: "Rock" },
  { title: "Stairway to Heaven", genre: "Rock" },
];
const cancionesPorGenero = {};
for (const track of tracks) {
  if (!Object.keys(cancionesPorGenero).includes(track.genre)) {
    cancionesPorGenero[track.genre] = [];
  }
  cancionesPorGenero[track.genre].push(track);
}
console.log(cancionesPorGenero);

// Ejercicio 31: bucles anidados para listar cada artista con sus influencias directas
const artists = [
  { name: "Kurt Cobain", influences: ["The Beatles", "Pixies", "Lead Belly"] },
  { name: "David Bowie", influences: ["Little Richard", "Chuck Berry", "The Velvet Underground"] },
  { name: "Eddie Vedder", influences: ["The Who", "Neil Young", "Jim Morrison"] },
  { name: "Freddie Mercury", influences: ["Liza Minnelli", "Jimi Hendrix", "Aretha Franklin"] },
  { name: "John Lennon", influences: ["Elvis Presley", "Chuck Berry", "Buddy Holly"] },
];
for (const artist of artists) {
  for (const influence of artist.influences) {
    console.log(`${artist.name} - influencia: ${influence}`);
  }
}
