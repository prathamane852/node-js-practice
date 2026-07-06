//require("./xyz"); // bydefault commonjs module in node js and require is part of commonjs moduling
// .js file are called as modules if we want to call one module to another We use require function 
// require function wont return variables and function to another module directly but it will run the another module code first
// 



const { calculatesum } = require("./xyz")

console.log("Hello");

var a= 10;

var b=20;

console.log(a+b);

console.log(calculatesum(a,b));


console.log(globalThis);

console.log(global===globalThis);