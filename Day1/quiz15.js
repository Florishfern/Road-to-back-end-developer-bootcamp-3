const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin, 
  output: process.stdout, 
});
rl.question('name : ', (input) => {
    console.log("Hello",input);
    console.log("Goodbye,",input);
    rl.close();
});