class Alumno {
  constructor({ nombre, apellido, edad, carrera, materias = [] } = {}) {
    this.nombre = String(nombre ?? "");
    this.apellido = String(apellido ?? "");
    this.edad = Number(edad ?? 0);
    this.carrera = String(carrera ?? "");
    this.materias = Array.isArray(materias) ? materias.slice() : [];
  }

  obtenerCarrera() {
    return this.carrera;
  }

  obtenerDatos() {
    return `${this.nombre} ${this.apellido}`.trim();
  }

  modificarEdad(number) {
    const n = Number(number);
    if (!Number.isFinite(n) || n < 0) throw new Error("Edad inválida");
    this.edad = n;
  }

  agregarMateria(materia) {
    const m = String(materia ?? "").trim();
    if (!m) throw new Error("La materia no puede estar vacía");
    this.materias.push(m);
  }

  mostrarMaterias() {
    console.table(this.materias.map((m, i) => ({ id : i + 1, materia: m })));
  }

  retornarEdad() {
    return this.edad;
  }
}

module.exports = Alumno;