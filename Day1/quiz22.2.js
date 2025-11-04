const { log } = require("console");

process.stdin.on('data', (input) => {
  if(input>80 && input < 100){
    console.log("4");
  }else if(input>=70 && input <= 79){
    console.log("3");
  }else if(input>=60 && input <= 69){
    console.log("2");
  }else if(input>=50 && input <= 59){
    console.log("1");
  }else if(input < 50){
    console.log("0")
  }else{
    console.log("Error");
    
  }
});