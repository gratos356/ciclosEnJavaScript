// Ejercicio 4 – Promedio de notas
// Crea un programa que: lea las notas de 5 estudiantes. Calcula el promedio de cada uno y
// determina, mediante condicionales, si aprueba (nota ≥ 3.0) o reprueba. Usa ciclos para
// ingresar los datos de manera ordenada.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

let cantNotas=parseInt(prompt("cuantas notas son por estudiante :"));
for (let i=0;i<2;i++){
    let contadorNotas=0;
    for (let e=0;e<cantNotas;e++){
        let nota=parseInt(prompt("ingrese la nota "+(e+1)+" del estudiante "+(i+1)+" "));
        contadorNotas+=nota
    }
    let promedio=contadorNotas/cantNotas
    if (promedio>=3) {
        console.log("el estudiante aprobo");
        
    }else{
        console.log("el estudiante reprobo");
        
    }
}