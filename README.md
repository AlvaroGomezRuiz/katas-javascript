# Katas JavaScript

Ejercicios obligatorios de JavaScript: básicos y avanzados, DOM, y ES6+ con asincronía.

## Estructura

- `basicos-y-avanzados/`: ejercicios 1 a 42, agrupados por temática. Cada archivo se ejecuta con Node (`node 01-variables-y-operadores.js`) y muestra su salida.
- `dom/`: ejercicios 1 a 5. Cada ejercicio tiene su `index.html` e `index.js`; el 5 también tiene `style.css`. Se abren en el navegador.
- `es6-y-asincronia/`: ejercicios 1 a 9. Los ejercicios 1 a 4, 6 y 7 son scripts para Node. Los ejercicios 5, 8 y 9 tienen `index.html` e `index.js` y se abren en el navegador.

## Notas de las decisiones

- Las funciones devuelven su resultado y el `console.log` queda al final, como pide cada enunciado.
- Básicos 11: promedio mezclado = (suma de los números + longitud de los textos) / número de elementos.
- Básicos 13: devuelve `[true, posicion]` si el nombre existe y `false` si no.
- Básicos 14 y 33 (y 39 en avanzados): se comprueban las claves con `Object.keys`, para que palabras como `constructor` no devuelvan propiedades heredadas.
- Básicos 36: edad aproximada = año actual - año de nacimiento, porque no hay mes ni día.
- ES6 6: aprobado = nota de 5 o más.
- ES6 2.5: se elimina el elemento de la posición 2 (la primera posición es la 0).
- ES6 8 y 9: usan `fetch` a APIs públicas. Necesitan conexión a internet. Si el navegador bloquea `fetch` al abrir el archivo directamente, sírvelo con un servidor local.

## Uso de IA

Parte de las soluciones se elaboró con la ayuda de un asistente de IA (Chat-GPT 6.2 High) solamente en puntos que no entendia.
