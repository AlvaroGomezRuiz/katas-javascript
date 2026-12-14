// Ejercicio 4: arrays (posiciones, añadir, reemplazar, invertir y buscar).
const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

// 4.1: acceso por posición (índice 3)
console.log(aldeanos[3]);

// 4.2: añadir al final
aldeanos.push("Cervasio");

// 4.3: cambio el primer elemento (índice 0)
aldeanos[0] = "Bambina";

// 4.4: invierto el orden del array
aldeanos.reverse();

// 4.5: sustituyo "Narciso" por "Canela" con splice.
// indexOf devuelve -1 si no existe, y splice(-1, 1) borraría el último elemento. Por eso compruebo antes.
const posicionNarciso = aldeanos.indexOf("Narciso");
if (posicionNarciso !== -1) {
  aldeanos.splice(posicionNarciso, 1, "Canela");
}

// 4.6: último elemento sin escribir su índice fijo
console.log(aldeanos[aldeanos.length - 1]);
