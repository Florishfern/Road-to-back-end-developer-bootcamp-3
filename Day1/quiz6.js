const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin, 
  output: process.stdout, 
});
let total = 0;
let weight = 0;
rl.question('weight : ', (input) => {
    weight = input;
    total = weight * 70;
    console.log(total+ " cc");
    rl.close();
});
