"use strict";
class Hospital {
    calcularDosis(peso, mgPorKg) {
        const dosisTotal = peso * mgPorKg;
        return dosisTotal;
    }
    calcularIMC(peso, altura) {
        const imc = peso / (altura * altura);
        return imc;
    }
    registrarVisitas(visitasActuales, nuevas) {
        const totalVisitas = visitasActuales + nuevas;
        return totalVisitas;
    }
}
const miHospital = new Hospital();
console.log("--- RESULTADOS ---");
const dosis = miHospital.calcularDosis(70, 10);
console.log(`La dosis necesaria es: ${dosis} mg`);
const imc = miHospital.calcularIMC(80, 1.75);
console.log(`El IMC del paciente es: ${imc.toFixed(2)}`);
const totalVisitas = miHospital.registrarVisitas(5, 1);
console.log(`El total de visitas es: ${totalVisitas}`);
