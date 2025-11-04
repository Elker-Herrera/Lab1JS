const prompt = require("prompt-sync")();

let edad = prompt("Digite su edad: ")
if (edad >= 18){
    console.log("Puedes entrar")
}else {
    console.log("No puedes entrar")
}

//Ejercicio 2 

let num = prompt("Digite un numero")
if (num > 0){
    console.log("Es positivo")
}else if (num == 0){
    console.log("Es cero")
}else if (num < 0){
    console.log("Es negativo")
}