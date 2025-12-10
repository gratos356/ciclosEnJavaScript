// Ejercicio 6 – Juego del adivinador
// Crea un programa que: genere un número aleatorio entre 1 y 20. El usuario intentará
// adivinarlo y el ciclo repetirá los intentos hasta que lo logre. Cada vez que falle, el
// programa debe indicar si el número buscado es mayor o menor que el ingresado.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let numero=Math.floor(Math.random()*20)+1;

while(true){
    let eleccion=parseInt(prompt("ingresa un numero etre 1 y 20 podras adivinar :"))
    if (eleccion===numero) {
        console.log("Ganaste");
        break;
    }else if (eleccion>numero) {
        console.log("el numero que buscas es menor al que ingresaste");
    }else if (eleccion<numero) {
        console.log("el numero que buscas es mayor al que ingresaste");
    }
}
