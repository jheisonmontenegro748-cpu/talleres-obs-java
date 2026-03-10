// Arreglo de estudiantes
let estudiantes = [
  {
    nombre: "Ana",
    edad: 20,
    colegio: "Colegio San José",
    profesor: "Carlos Pérez",
    materias: [
      { nombre: "Matemáticas", nota: 4.5 },
      { nombre: "Historia", nota: 3.8 },
      { nombre: "Programación", nota: 4.9 }
    ]
  },
  {
    nombre: "Carlos",
    edad: 22,
    colegio: "Colegio San José",
    profesor: "María Gómez",
    materias: [
      { nombre: "Matemáticas", nota: 3.2 },
      { nombre: "Historia", nota: 4.0 },
      { nombre: "Programación", nota: 3.7 }
    ]
  },
  {
    nombre: "Laura",
    edad: 19,
    colegio: "Colegio San José",
    profesor: "Andrés Torres",
    materias: [
      { nombre: "Matemáticas", nota: 4.8 },
      { nombre: "Historia", nota: 4.4 },
      { nombre: "Programación", nota: 4.6 }
    ]
  }
];


for (let estudiante of estudiantes) {
  let suma = 0;
  let contador = 0;


  for (let materia of estudiante.materias) {
    suma += materia.nota;
    contador++;
  }


  let promedio = suma / contador;

  
  console.log("Estudiante: " + estudiante.nombre);
  console.log("Colegio: " + estudiante.colegio);
  console.log("Profesor: " + estudiante.profesor);
  console.log("Promedio: " + promedio);
  console.log("--------------------");
}