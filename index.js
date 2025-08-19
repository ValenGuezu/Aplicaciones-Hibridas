const Alumno = require('./Alumno');

function demo() {
  const juan = new Alumno({
    nombre: 'Juan',
    apellido: 'Pérez',
    edad: 20,
    carrera: 'Ingeniería en Sistemas',
    materias: ['Algoritmos', 'Matemática I']
  });

  console.log('Carrera:', juan.obtenerCarrera());
  console.log('Datos:', juan.obtenerDatos());
  console.log('Edad (inicio):', juan.retornarEdad());

  juan.modificarEdad(21);
  console.log('Edad (modificada):', juan.retornarEdad());

  juan.agregarMateria('Programación I');
  console.log('Materias:');
  juan.mostrarMaterias();
}

if (require.main === module) {
  demo();
}