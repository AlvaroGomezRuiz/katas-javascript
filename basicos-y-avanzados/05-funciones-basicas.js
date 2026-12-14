// Ejercicios 7 a 14: funciones básicas, con bucles y acumuladores.

// Ejercicio 7: devuelvo el número más alto de los dos
function greaterNumber(numberOne, numberTwo) {
  if (numberOne > numberTwo) {
    return numberOne;
  }
  return numberTwo;
}

console.log(greaterNumber(4, 9));
console.log(greaterNumber(12, 3));

// Ejercicio 8: palabra más larga. Uso > y no >=, así que con igual longitud gana la primera.
function findLongestWord(stringList) {
  let palabraMasLarga = "";
  for (const word of stringList) {
    if (word.length > palabraMasLarga.length) {
      palabraMasLarga = word;
    }
  }
  return palabraMasLarga;
}

const avengers = ["Hulk", "Thor", "Iron Man", "Captain A.", "Spiderman", "Captain M."];
console.log(findLongestWord(avengers));

// Ejercicio 9: suma de todos los elementos
function sumNumbers(numberList) {
  let total = 0;
  for (const number of numberList) {
    total += number;
  }
  return total;
}

const numerosSuma = [1, 2, 3, 5, 45, 37, 58];
console.log(sumNumbers(numerosSuma));

// Ejercicio 10: promedio = suma entre cantidad de elementos. Con lista vacía devuelvo 0 para no dividir entre 0.
function average(numberList) {
  if (numberList.length === 0) {
    return 0;
  }
  return sumNumbers(numberList) / numberList.length;
}

const numerosPromedio = [12, 21, 38, 5, 45, 37, 6];
console.log(average(numerosPromedio));

// Ejercicio 11: promedio mezclado.
// Sumo el valor de los números y la longitud de los textos, y divido entre el número de elementos.
function averageWord(list) {
  if (list.length === 0) {
    return 0;
  }
  let total = 0;
  for (const element of list) {
    if (typeof element === "number") {
      total += element;
    } else {
      total += element.length;
    }
  }
  return total / list.length;
}

const mixedElements = [6, 1, "Marvel", 1, "hamburguesa", "10", "Prometeo", 8, "Hola mundo"];
console.log(averageWord(mixedElements));

// Ejercicio 12: valores únicos, en el orden en que aparecen
function removeDuplicates(list) {
  const valoresUnicos = [];
  for (const item of list) {
    if (!valoresUnicos.includes(item)) {
      valoresUnicos.push(item);
    }
  }
  return valoresUnicos;
}

const duplicates = [
  "sushi", "pizza", "burger", "potatoe", "pasta", "ice-cream",
  "pizza", "chicken", "onion rings", "pasta", "soda",
];
console.log(removeDuplicates(duplicates));

// Ejercicio 13: buscador de nombres.
// Devuelvo [true, posicion] si el nombre está en la lista, o false si no está.
function nameFinder(nameList, nombreBuscado) {
  for (let posicion = 0; posicion < nameList.length; posicion++) {
    if (nameList[posicion] === nombreBuscado) {
      return [true, posicion];
    }
  }
  return false;
}

const names = [
  "Peter", "Steve", "Tony", "Natasha", "Clint", "Logan",
  "Xabier", "Bruce", "Peggy", "Jessica", "Marc",
];
console.log(nameFinder(names, "Tony"));
console.log(nameFinder(names, "Thor"));

// Ejercicio 14: cuántas veces aparece cada palabra. Devuelvo un objeto { palabra: veces }.
// Uso un objeto sin prototipo: así "constructor", "toString" o "__proto__" son claves normales.
// Con {} heredaría propiedades de Object, y "__proto__" ni siquiera se guardaría como clave.
function repeatCounter(list) {
  const conteos = Object.create(null);
  for (const word of list) {
    if (conteos[word] === undefined) {
      conteos[word] = 1;
    } else {
      conteos[word] += 1;
    }
  }
  return conteos;
}

const words = ["code", "repeat", "eat", "sleep", "code", "enjoy", "sleep", "code", "enjoy", "sleep", "code"];
console.log(repeatCounter(words));
