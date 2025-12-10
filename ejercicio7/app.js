// Ejercicio 7 – Contador de pares e impares
// Crea un programa que: permita al usuario ingresar 10 números. Al final, muestra cuántos
// fueron pares y cuántos impares.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let pares=0;
let impares=0;

for (let i=0;i<10;i++){
    let numero=parseInt(prompt(`ingrese el numero ${i+1} :`))
    if (numero%2==0) {
        pares++
    }else{
        impares++
    }
}
console.log(`La cantidad de pares fue de ${pares}\nLa cantidad de impares fue de ${impares}`);
