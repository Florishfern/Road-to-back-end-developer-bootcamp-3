const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin, 
  output: process.stdout, 
});
let total = 0;
let weight = 0;
rl.question('weight : ', (input) => {
    weight = input;
    total = (weight * 70)/1000;
    console.log(total+ " liter");
    rl.close();
});