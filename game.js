let n = Math.floor(Math.random() * 20) + 1; //numero aleatorio / random number
let num; // se crea una variable vacia para que el while sirva / An empty variable is created so that the while loop can work.

// el while se se va a repetir mientras que la variable num sea diferente "!" de n / The while loop will repeat as long as the variable num is different from "!" from n
while (num != n)
{
    num = Number(prompt("ingresa un numero del 1 al 20:"));

    if (num == n) {
        console.log("tremendo ganador");
    } 
//  ayuda en equipo , la siguinte parte realizada gracias a un compáñero :) , frío o caliente (diferencia de 2 o menos) / Teamwork, the next part completed thanks to a teammate :) , hot or cold (difference of 2 or less)
    else if (Math.abs(n - num) <= 2) {
        console.log("caliente");
    } 
    else {
        console.log("frio");
    }
}