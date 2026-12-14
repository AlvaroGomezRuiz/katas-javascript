// Ejercicio 2: insertar, cambiar y eliminar nodos.

// Guardo los dos div sin clase antes de añadir nada.
// Así sé cuáles son en el apartado 2.8, aunque el script añada más divs al final del body.
const divsSinClase = document.querySelectorAll('body > div:not([class])');
const segundoDivSinClase = divsSinClase[1];

// 2.1: div vacío al final del body
const divVacio = document.createElement('div');
document.body.appendChild(divVacio);

// 2.2: div que contiene un párrafo
const divConParrafo = document.createElement('div');
const parrafoDelDiv = document.createElement('p');
parrafoDelDiv.textContent = 'Soy un párrafo dentro de un div';
divConParrafo.appendChild(parrafoDelDiv);
document.body.appendChild(divConParrafo);

// 2.3: div con seis párrafos creados en un bucle
const divConSeisParrafos = document.createElement('div');
for (let numero = 1; numero <= 6; numero++) {
  const parrafo = document.createElement('p');
  parrafo.textContent = `Párrafo ${numero}`;
  divConSeisParrafos.appendChild(parrafo);
}
document.body.appendChild(divConSeisParrafos);

// 2.4: párrafo con texto dinámico
const parrafoDinamico = document.createElement('p');
parrafoDinamico.textContent = 'Soy dinámico!';
document.body.appendChild(parrafoDinamico);

// 2.5: cambio el texto del h2 con la clase fn-insert-here.
// Uso h2 para no confundirlo con los div que tienen esa misma clase.
document.querySelector('h2.fn-insert-here').textContent = 'Wubba Lubba dub dub';

// 2.6: lista ul con un li por cada aplicación
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const listaApps = document.createElement('ul');
for (const app of apps) {
  const elementoLi = document.createElement('li');
  elementoLi.textContent = app;
  listaApps.appendChild(elementoLi);
}
document.body.appendChild(listaApps);

// 2.7: elimino todos los nodos con la clase fn-remove-me
document.querySelectorAll('.fn-remove-me').forEach((elemento) => elemento.remove());

// 2.8: párrafo entre los dos div sin clase.
// appendChild solo añade al final, así que uso insertBefore con el segundo div como referencia.
const parrafoEnMedio = document.createElement('p');
parrafoEnMedio.textContent = 'Voy en medio!';
document.body.insertBefore(parrafoEnMedio, segundoDivSinClase);

// 2.9: párrafo dentro de cada div con la clase fn-insert-here (no dentro del h2)
document.querySelectorAll('div.fn-insert-here').forEach((div) => {
  const parrafo = document.createElement('p');
  parrafo.textContent = 'Voy dentro!';
  div.appendChild(parrafo);
});
