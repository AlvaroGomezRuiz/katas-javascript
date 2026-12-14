// Ejercicio 1: selectores.
// Uso querySelector para un elemento y querySelectorAll cuando el enunciado pide "todos".

// 1.1: botón con la clase showme
console.log(document.querySelector('.showme'));

// 1.2: título con el id pillado
console.log(document.querySelector('#pillado'));

// 1.3: todos los párrafos
console.log(document.querySelectorAll('p'));

// 1.4: todos los elementos con la clase pokemon
console.log(document.querySelectorAll('.pokemon'));

// 1.5: todos los elementos con data-function="testMe"
console.log(document.querySelectorAll('[data-function="testMe"]'));

// 1.6: el tercer elemento con data-function="testMe". Las posiciones empiezan en 0, así que es el índice 2.
console.log(document.querySelectorAll('[data-function="testMe"]')[2]);
