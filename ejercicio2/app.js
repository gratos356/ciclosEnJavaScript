// Crea un programa que: dado un número ingresado por el usuario, muestre su tabla de
// multiplicar hasta el 12. El ciclo debe permitir repetir el proceso si el usuario desea
// consultar otra tabla.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

while(true){
    let numero=parseInt(prompt("ingrese un numero :"));
    for(let i=0;i<=12;i++){
        let tabla=numero*i;
        console.log(tabla);
        
    }
    let continuar=prompt("desea continuar si/no :")
    if (continuar==="si") {
        continue;
    }else{
        break;
    }
}