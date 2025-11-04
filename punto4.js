const prompt = require("prompt-sync")();

let num = prompt("Digite el numero hasta donde quiere contar");
let cont = 1;

while (cont <= num){
    console.log(cont);
    cont ++
}

// ejercicio 2

let contraseña = prompt("Establece tu contraseña")
let cont2 = 0;
while (cont < 1){
    let intcontra = prompt("Digita tu contraseña")
    if (intcontra == contraseña){
        console.log("Contraseña correcta")
        cont2 ++
    }
        
}
