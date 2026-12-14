// Ejercicio 5: lista de álbumes creada desde un array.
const albums = [
  'De Mysteriis Dom Sathanas',
  'Reign of Blood',
  'Ride the Lightning',
  'Painkiller',
  'Iron Fist',
];

const listaAlbumes = document.querySelector('#lista-albumes');
for (const album of albums) {
  const elementoAlbum = document.createElement('li');
  elementoAlbum.classList.add('album');
  elementoAlbum.textContent = album;
  listaAlbumes.appendChild(elementoAlbum);
}
