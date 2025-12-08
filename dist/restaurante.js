"use strict";
class Restaurante {
    calcularTotal(precio, cantidad) {
        let resultado = precio * cantidad;
        return resultado;
    }
    aplicarDescuento(total, descuento) {
        let valorDescuento = (total * descuento) / 100;
        let totalFinal = total - valorDescuento;
        return totalFinal;
    }
    calcularPropina(total, porcentaje) {
        let valorPropina = total * (porcentaje / 100);
        return valorPropina;
    }
}
const miRestaurante = new Restaurante();
const precioHamburguesa = 20;
const cantidadPedida = 5;
console.log("--- Inicio del Pedido ---");
const totalInicial = miRestaurante.calcularTotal(precioHamburguesa, cantidadPedida);
console.log(`Total por ${cantidadPedida} hamburguesas: $${totalInicial}`);
const totalConDescuento = miRestaurante.aplicarDescuento(totalInicial, 8);
console.log(`Total con 8% de descuento: $${totalConDescuento}`);
const propina = miRestaurante.calcularPropina(totalConDescuento, 15);
console.log(`Propina sugerida (15%): $${propina}`);
const totalPagar = totalConDescuento + propina;
console.log(`Total final a pagar en caja: $${totalPagar}`);
