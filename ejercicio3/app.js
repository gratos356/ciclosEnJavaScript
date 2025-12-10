// Ejercicio 3 – Cajero automático
// Crea un programa que: simule un cajero automático. El usuario inicia con un saldo
// definido en una variable constante. Podrá retirar dinero varias veces mientras tenga
// fondos suficientes. Si intenta retirar más de lo que tiene, debe aparecer un mensaje de
// error y no permitir la transacción.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

const saldo=2000000;
let saldoRestante=saldo;

while (true){
    console.log(`su saldo es de ${saldoRestante}`);
    let retiro=parseInt(prompt("ingrese de cuanto va a ser su retiro :"))
    if (retiro>saldoRestante || retiro==0) {
        console.log("saldo insuficiente");
        break;
    }else{
        saldoRestante-=retiro;
        console.log("retiro exitoso");
        
    }
    
}