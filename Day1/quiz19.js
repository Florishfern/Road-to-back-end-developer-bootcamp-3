//no output

//19.1
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin, 
  output: process.stdout, 
});
rl.question('point : ', (input) => {
    if(point > 90){
        console.log("4")
    }
    rl.close();
});