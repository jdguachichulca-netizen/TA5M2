class Auto {
    acelerar(velocidadActual: number, incremento: number): number {
        const nuevaVelocidad = velocidadActual + incremento;
        return nuevaVelocidad;
    }
    frenar(velocidadActual: number, disminucion: number): number {
        const nuevaVelocidad = velocidadActual - disminucion;

        if (nuevaVelocidad < 0) {
            return 0;
        } else {
            return nuevaVelocidad;
        }
    }
    recorrer(distancia: number, tiempo: number): number {
        if (tiempo <= 0) {
            console.log("El tiempo debe ser mayor a 0");
            return 0;
        }
        return distancia / tiempo;
    }
}
const miAuto = new Auto();
let velocidad = miAuto.acelerar(100, 10);
console.log("Velocidad después de acelerar: " + velocidad + " km/h"); 
velocidad = miAuto.frenar(velocidad, 50);
console.log("Velocidad después de frenar: " + velocidad + " km/h");
const velocidadMedia = miAuto.recorrer(100, 20);
console.log("Velocidad media del trayecto: " + velocidadMedia + " km/h");