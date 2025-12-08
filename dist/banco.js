"use strict";
class Banco {
    depositar(saldo, monto) {
        const nuevoSaldo = saldo + monto;
        return nuevoSaldo;
    }
    retirar(saldo, monto) {
        if (monto > saldo) {
            throw new Error("Fondos insuficientes");
        }
        return saldo - monto;
    }
    transferir(saldoOrigen, monto) {
        if (monto > saldoOrigen) {
            throw new Error("No se puede transferir más del saldo disponible");
        }
        return saldoOrigen - monto;
    }
}
const miBanco = new Banco();
try {
    let miSaldo = 100;
    console.log("Saldo inicial: " + miSaldo);
    miSaldo = miBanco.depositar(miSaldo, 10);
    console.log("Saldo tras depósito: " + miSaldo);
    miSaldo = miBanco.retirar(miSaldo, 100);
    console.log("Saldo tras retiro: " + miSaldo);
    miBanco.retirar(miSaldo, 100);
}
catch (error) {
    console.error("¡Error ocurrido!: " + error.message);
}
