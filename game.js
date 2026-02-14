let n = Math.floor(Math.random() * 20) + 1; //numero aleatorio / random number
let num; // se crea una variable vacia para que el while sirva / An empty variable is created so that the while loop can work.

// el while se se va a repetir mientras que la variable num sea diferente "!" de n / The while loop will repeat as long as the variable num is different from "!" from n
while (num != n)
{
    num = Number(prompt("ingresa un numero del 1 al 20:"));

    if (num == n) {
        console.log("tremendo ganador");
    } 
}