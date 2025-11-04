const prompt = require("prompt-sync")();


let añonaci = prompt("digita tu año de nacimiento: ");
let añoactu = prompt("Digita el año en el que estamos: ");
let Edad = añoactu - añonaci;
console.log("Tu edad es: ", Edad)

//ejercicio 2

let num1 = Number(prompt("Digita el primer numero: "));
let num2 = Number(prompt("Digita el segundo numero: "));
let suma = num1 + num2; 
console.log(suma)
