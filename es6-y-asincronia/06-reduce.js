// Ejercicio 6: reduce para acumular un valor a partir de un array.

// Notas de los exámenes de los alumnos
const exams = [
  { name: 'Yuyu Cabeza Crack', score: 5 },
  { name: 'Maria Aranda Jimenez', score: 1 },
  { name: 'Cristóbal Martínez Lorenzo', score: 6 },
  { name: 'Mercedez Regrera Brito', score: 7 },
  { name: 'Pamela Anderson', score: 3 },
  { name: 'Enrique Perez Lijó', score: 6 },
  { name: 'Pedro Benitez Pacheco', score: 8 },
  { name: 'Ayumi Hamasaki', score: 4 },
  { name: 'Robert Kiyosaki', score: 2 },
  { name: 'Keanu Reeves', score: 10 },
];

// 6.1: suma de todas las notas. El 0 es el valor inicial del acumulador.
const sumaNotas = exams.reduce((total, exam) => total + exam.score, 0);

// 6.2: suma solo de las notas aprobadas. Considero aprobado un 5 o más.
const sumaAprobados = exams
  .filter((exam) => exam.score >= 5)
  .reduce((total, exam) => total + exam.score, 0);

// 6.3: media de las notas: la suma de 6.1 entre el número de exámenes
const mediaNotas = sumaNotas / exams.length;
