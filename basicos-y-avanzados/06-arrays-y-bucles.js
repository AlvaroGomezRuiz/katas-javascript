// Ejercicios 15 a 22: arrays con for, for...of, for...in, includes y filtrado.

// Ejercicio 15: productos que contienen "Camiseta"
const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];
for (const product of products) {
  if (product.includes("Camiseta")) {
    console.log(product);
  }
}

// Ejercicio 16: recorro los destinos con for...of
const placesToTravel = ["Japon", "Venecia", "Murcia", "Santander", "Filipinas", "Madagascar"];
for (const place of placesToTravel) {
  console.log(place);
}

// Ejercicio 17: recorro las propiedades del objeto con for...in
const alien = {
  name: "Xenomorph",
  species: "Xenomorph XX121",
  origin: "Unknown",
  weight: 180,
};
for (const property in alien) {
  console.log(`La propiedad ${property} tiene cómo valor: ${alien[property]}`);
}

// Ejercicio 18: quito los objetos con id 11 y 40.
// Recorro el array de final a principio: si borro un elemento, no me salto el siguiente.
const lugaresConId = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];
for (let posicion = lugaresConId.length - 1; posicion >= 0; posicion--) {
  const lugar = lugaresConId[posicion];
  if (lugar.id === 11 || lugar.id === 40) {
    lugaresConId.splice(posicion, 1);
  }
}
console.log(lugaresConId);

// Ejercicio 19: creo un array sin los juguetes cuyo nombre contiene "gato" (sin distinguir mayúsculas)
const toys = [
  { id: 5, name: "Transformers" },
  { id: 11, name: "LEGO" },
  { id: 23, name: "Hot Wheels" },
  { id: 40, name: "Rascador de gato" },
  { id: 40, name: "FurReal Friends gato interactivo" },
  { id: 60, name: "Nerf Blaster" },
  { id: 71, name: "Sylvanian Families - Familia gato" },
];
const juguetesSinGato = [];
for (const toy of toys) {
  if (!toy.name.toLowerCase().includes("gato")) {
    juguetesSinGato.push(toy);
  }
}
console.log(juguetesSinGato);

// Ejercicio 20: juguetes con más de 15 ventas
const popularToys = [];
const juguetesConVentas = [
  { id: 101, name: "Super Soaker", sellCount: 15 },
  { id: 102, name: "Tamagotchi", sellCount: 22 },
  { id: 103, name: "Polly Pocket", sellCount: 8 },
  { id: 104, name: "Yo-yo", sellCount: 33 },
  { id: 105, name: "Pikachu plush toy", sellCount: 19 },
  { id: 106, name: "Rubik's Cube", sellCount: 27 },
  { id: 107, name: "Fidget Spinner", sellCount: 12 },
  { id: 108, name: "Slinky", sellCount: 5 },
  { id: 109, name: "Magic 8-Ball", sellCount: 38 },
  { id: 110, name: "Troll Doll", sellCount: 20 },
];
for (const toy of juguetesConVentas) {
  if (toy.sellCount > 15) {
    popularToys.push(toy);
  }
}
console.log(popularToys);

// Ejercicio 21: usuarios menores y mayores de edad. Uso dos condiciones separadas.
const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];
const menoresDeEdad = [];
const mayoresDeEdad = [];
for (const user of users) {
  if (user.years < 18) {
    menoresDeEdad.push(user.name);
  }
  if (user.years >= 18) {
    mayoresDeEdad.push(user.name);
  }
}
console.log("Usuarios menores de edad: " + menoresDeEdad.join(", "));
console.log("Usuarios mayores de edad: " + mayoresDeEdad.join(", "));

// Ejercicio 22: cambio cada comida no vegana por una fruta distinta.
// siguienteFruta avanza en cada cambio, así que ninguna fruta se repite.
const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];
let siguienteFruta = 0;
for (let posicion = 0; posicion < foodSchedule.length; posicion++) {
  const comida = foodSchedule[posicion];
  if (!comida.isVegan && siguienteFruta < fruits.length) {
    comida.name = fruits[siguienteFruta];
    comida.isVegan = true;
    siguienteFruta++;
  }
}
console.log(foodSchedule);
