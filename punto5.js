const prompt = require("prompt-sync")();

for (cont = 1; cont <= 10; cont++){
    console.log(cont)
}

//Ejercicio 2

let num = prompt("Digita un numero: ")

for (cont = 1; cont <= 10; cont ++){
    let multi = num * cont
    console.log(num, "x", cont, "=", multi)
}