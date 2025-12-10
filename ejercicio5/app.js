// Ejercicio 5 – Tienda de productos
// Crea un programa que: simule la venta de productos. El usuario podrá registrar la compra
// de varios artículos hasta que decida no comprar más. Se debe calcular el total de la
// compra y aplicar un descuento del 10% si el valor supera los $100.000.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();
let total=0;
while(true){
    let producto=prompt("ingrese el nombre del producto que desea llevar o (NO) si desea salir del sistema :").toLocaleLowerCase();
    if (producto==="no") {
        console.log("abandonando el sistema .....");
        break;
        
    }
    let precio=parseInt(prompt(`ingrese el precio de ${producto} :`));
    total+=precio
}
console.log(`el total de la compra es ${total}`);
