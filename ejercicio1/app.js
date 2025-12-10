// Ejercicio 1 – Números primos
// Crea un programa que: muestre todos los números primos entre 1 y 50. Utiliza ciclos y
// condicionales para verificar qué números cumplen la condición de ser primos.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();


for (let i=2;i<=50;i++){
    let esPrimo=true;

    for(let e=2;e<=Math.sqrt(i);e++){
        if (i%e===0) {
            esPrimo=false
            break;
        }
    }
    if (esPrimo) {
        console.log(i);
        
    }
}
