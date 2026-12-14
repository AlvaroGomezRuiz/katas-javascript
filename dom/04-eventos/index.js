// Ejercicio 4: eventos click, focus e input.
// El input con la clase click no se usa: el enunciado pide el evento click sobre el botón.

// 4.1: al pulsar el botón, imprimo el objeto del evento
const botonPulsar = document.querySelector('#btnToClick');
botonPulsar.addEventListener('click', (evento) => {
  console.log(evento);
});

// 4.2: al recibir el foco, imprimo el valor del input de foco
const inputConFoco = document.querySelector('input.focus');
inputConFoco.addEventListener('focus', () => {
  console.log(inputConFoco.value);
});

// 4.3: cada vez que cambia el texto, imprimo el valor del input de valor
const inputConValor = document.querySelector('input.value');
inputConValor.addEventListener('input', () => {
  console.log(inputConValor.value);
});
