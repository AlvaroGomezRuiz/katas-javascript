// Ejercicio 1: desestructuración (destructuring) de objetos y arrays.

// 1.1: extraigo title, gender y year del objeto game
const game = {
  title: 'The Last of Us 2',
  gender: ['action', 'zombie', 'survival'],
  year: 2020,
};
const { title, gender, year } = game;
console.log(title);
console.log(gender);
console.log(year);

// 1.2: extraigo cada fruta del array en su propia variable
const fruits = ['Banana', 'Strawberry', 'Orange'];
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1, fruit2, fruit3);

// 1.3: el objeto devuelto tiene una propiedad "name", pero la guardo con otro nombre
// para no chocar con la variable "name" del apartado 1.4.
const animalFunction = () => {
  return { name: 'Bengal Tiger', race: 'Tiger' };
};
const { name: nombreAnimal, race } = animalFunction();
console.log(nombreAnimal, race);

// 1.4: extraigo name e itv del objeto car, y los tres años del array itv
const car = {
  name: 'Mazda 6',
  itv: [2015, 2011, 2020],
};
const { name, itv } = car;
const [primeraItv, segundaItv, terceraItv] = itv;
console.log(name, itv);
console.log(primeraItv, segundaItv, terceraItv);
