// Ejercicio 3: listas, tarjetas y botones creados desde JavaScript.

// 3.1: lista de países en el body
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const listaPaises = document.createElement('ul');
for (const country of countries) {
  const elementoLi = document.createElement('li');
  elementoLi.textContent = country;
  listaPaises.appendChild(elementoLi);
}
document.body.appendChild(listaPaises);

// 3.2: elimino el párrafo con la clase fn-remove-me
document.querySelector('.fn-remove-me').remove();

// 3.3: lista de coches dentro del div con data-function="printHere"
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const contenedorCoches = document.querySelector('[data-function="printHere"]');
const listaCoches = document.createElement('ul');
for (const car of cars) {
  const elementoLi = document.createElement('li');
  elementoLi.textContent = car;
  listaCoches.appendChild(elementoLi);
}
contenedorCoches.appendChild(listaCoches);

// 3.4: tarjetas con un h4 y una imagen.
// Las guardo en un contenedor propio para poder borrar la última en 3.5.
const imagenesAleatorias = [
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' },
];
const contenedorTarjetas = document.createElement('div');
for (const imagen of imagenesAleatorias) {
  const tarjeta = document.createElement('div');
  tarjeta.classList.add('tarjeta');

  const titulo = document.createElement('h4');
  titulo.textContent = imagen.title;
  const foto = document.createElement('img');
  foto.src = imagen.imgUrl;
  foto.alt = imagen.title;
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(foto);

  // 3.6: botón que elimina solo esta tarjeta. Como el botón está dentro, desaparece con ella.
  const botonEliminarTarjeta = document.createElement('button');
  botonEliminarTarjeta.textContent = 'Eliminar esta tarjeta';
  botonEliminarTarjeta.addEventListener('click', () => tarjeta.remove());
  tarjeta.appendChild(botonEliminarTarjeta);

  contenedorTarjetas.appendChild(tarjeta);
}
document.body.appendChild(contenedorTarjetas);

// 3.5: botón que elimina la última tarjeta de la serie.
// Compruebo que quede alguna tarjeta antes de intentar borrarla.
const botonEliminarUltima = document.createElement('button');
botonEliminarUltima.textContent = 'Eliminar última tarjeta';
botonEliminarUltima.addEventListener('click', () => {
  const tarjetas = document.querySelectorAll('.tarjeta');
  if (tarjetas.length > 0) {
    tarjetas[tarjetas.length - 1].remove();
  }
});
document.body.appendChild(botonEliminarUltima);
