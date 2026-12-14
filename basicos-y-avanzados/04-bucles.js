// Ejercicio 6: bucles for.

// 6.1: números del 0 al 9
for (let i = 0; i <= 9; i++) {
  console.log(i);
}

// 6.2: solo los pares. Un número es par si el resto de dividirlo entre 2 es 0.
for (let i = 0; i <= 9; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 6.3: cuento ovejas durante 10 vueltas; en la última me duermo
for (let vuelta = 1; vuelta <= 10; vuelta++) {
  if (vuelta < 10) {
    console.log("Intentando dormir 🐑");
  } else {
    console.log("¡Dormido!");
  }
}
