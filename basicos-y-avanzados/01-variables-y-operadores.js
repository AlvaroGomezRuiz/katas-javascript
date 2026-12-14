// Ejercicios 1 a 3: variables, operadores y asignación.

// Ejercicio 1: variables y suma
const miSuperheroeFavorito = "Hulk";
const numeroFavorito = 50;
const altura = 5;
const longitud = 10;
const suma = altura + longitud;

console.log(miSuperheroeFavorito);
console.log(numeroFavorito);
console.log(altura);
console.log(longitud);
console.log(suma);

// Ejercicio 2: objetos, concatenación y precios
const jedi = { nombre: "Luke Skywalker", edad: 19 };
// Con const no puedo reasignar jedi, pero sí cambiar sus propiedades.
jedi.edad = 25;

const nombre = "Leia";
const apellido = "Organa";
const edad = 20;
console.log("Soy " + nombre + " " + apellido + ", tengo " + edad + " años y soy una princesa de Alderaan.");

const sable1 = { nombre: "Shoto de Yoda", precio: 1500 };
const sable2 = { nombre: "Sable de Darth Vader", precio: 2000 };
const precioTotalSables = sable1.precio + sable2.precio;
console.log(precioTotalSables);

// Como precioBaseGlobal se reasigna, lo declaro con let.
let precioBaseGlobal = 10000;
precioBaseGlobal = 25000;

const nave1 = { nombre: "Ala-X", precioBase: 50000, precioFinal: 60000 };
const nave2 = { nombre: "Halcón Milenario", precioBase: 70000, precioFinal: 80000 };
nave1.precioFinal = nave1.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase + precioBaseGlobal;

// Ejercicio 3: operadores aritméticos y de asignación
// 3.1
console.log(10 * 5);
// 3.2
console.log(10 / 2);
// 3.3
console.log(15 % 9);

// 3.4: o empieza valiendo p (10) y le sumo j (5) con asignación compuesta
const p = 10;
const j = 5;
let o = p;
o += j;

// 3.5: i empieza valiendo c (10) y lo multiplico por m (5) con asignación compuesta
const c = 10;
const m = 5;
let i = c;
i *= m;

console.log(o);
console.log(i);
