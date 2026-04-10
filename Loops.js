// write a program to print 0 to 100.

// for (let i = 0; i <= 100; i++) {
//     console.log(i)
    
// }


// Write a program to print all even numbers from 0 to 100.

// for (let num = 0; num <= 100; num++) {
//     if(num % 2 == 0){
//         console.log("even no" ,num);
//     }    
// }

// practice Qs3

let gameNum = 25;

let userNum = prompt("Guess the game number ");

while (userNum != gameNum) {
   userNum = prompt("You entered wrong number, Guess again")
}
 console.log("Congratulations, you entered right number");