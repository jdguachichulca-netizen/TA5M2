"use strict";
class Estudiante {
    agregarNota(promedio, nuevaNota) {
        const nuevoPromedio = (promedio + nuevaNota) / 2;
        return nuevoPromedio;
    }
    aprobar(nota, minima) {
        if (nota >= minima) {
            return true;
        }
        else {
            return false;
        }
    }
    calcularFaltas(faltasActuales, nuevas) {
        return faltasActuales + nuevas;
    }
}
const miEstudiante = new Estudiante();
const promedioActualizado = miEstudiante.agregarNota(5, 10);
console.log("El nuevo promedio es:", promedioActualizado);
const pasoLaMateria = miEstudiante.aprobar(3, 7);
console.log("¿El estudiante aprobó?:", pasoLaMateria);
const totalFaltas = miEstudiante.calcularFaltas(5, 3);
console.log("Total de faltas:", totalFaltas);
