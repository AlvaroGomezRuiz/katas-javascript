// Ejercicio 3: map para transformar cada elemento y obtener un array nuevo.

// 3.1: array con los nombres de los usuarios
const users = [
  { id: 1, name: 'Abel' },
  { id: 2, name: 'Julia' },
  { id: 3, name: 'Pedro' },
  { id: 4, name: 'Amanda' },
];
const nombresUsuarios = users.map((user) => user.name);

// 3.2: mismos nombres, pero los que empiezan por "A" se cambian a "Anacleto"
const nombresConAnacleto = users.map((user) =>
  user.name.startsWith('A') ? 'Anacleto' : user.name,
);

// 3.3: nombres de ciudades; las visitadas añaden " (Visitado)" al final
const cities = [
  { isVisited: true, name: 'Tokyo' },
  { isVisited: false, name: 'Madagascar' },
  { isVisited: true, name: 'Amsterdam' },
  { isVisited: false, name: 'Seul' },
];
const ciudadesConEstado = cities.map((city) =>
  city.isVisited ? `${city.name} (Visitado)` : city.name,
);
