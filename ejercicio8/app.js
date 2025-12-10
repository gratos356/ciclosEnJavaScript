// Ejercicio 8 – Control de acceso
// Crea un programa que: solicite un usuario y contraseña. El programa debe permitir hasta
// 3 intentos; si el usuario falla en todos, mostrar un mensaje de “Acceso denegado”. Si
// acierta, mostrar “Bienvenido”.

import datoPorTerminal from "prompt-sync";

const prompt=datoPorTerminal();

const usuario="kratos";
const contraseña="juan123";
let intentos=3;

while(true){
    let preguntaUsuario=prompt("ingrese el nombre de usuario :");
    let preguntaContraseña=prompt("ingrese la contraseña :");
    if (preguntaContraseña===contraseña && preguntaUsuario===usuario) {
        console.log("Bienvenido mrt kratos");
        break;
    }else{
        intentos-=1;
        console.log(`usuario o contraseña incorrectos le quedan ${intentos} intentos`);
    }if (intentos==0) {
        console.log("acceso denegado intentos agotados");
        break;
    }
}
