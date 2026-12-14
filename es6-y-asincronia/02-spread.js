// Ejercicio 2: spread (...) para copiar y combinar sin modificar los originales.

// 2.1: copia del array pointsList
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopia = [...pointsList];

// 2.2: copia del objeto toy
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };
const toyCopia = { ...toy };

// 2.3: array nuevo con los valores de los dos arrays
const pointsLis2 = [54, 87, 99, 65, 32];
const pointsUnidos = [...pointsList, ...pointsLis2];

// 2.4: objeto nuevo con las propiedades de toy y toyUpdate.
// Si una clave aparece en los dos, gana el valor de toyUpdate, porque va después.
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk'] };
const toyFusionado = { ...toy, ...toyUpdate };

// 2.5: copia de colors sin el elemento de la posición 2 ('amarillo').
// Las posiciones empiezan en 0: tomo los índices 0 y 1, y desde el 3 en adelante.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsSinPosicionDos = [...colors.slice(0, 2), ...colors.slice(3)];
