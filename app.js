const chalk = require("chalk");
const moment = require("moment");

const math = require("./mathModule");
const message = require("./messageModule");

console.log(chalk.green("Node.js Multi File App"));

console.log(message.greet("Sumita"));
console.log("Addition:", math.add(5, 3));
console.log("Subtraction:", math.subtract(8, 2));

console.log("Date & Time:", moment().format("DD-MM-YYYY HH:mm:ss"));
console.log(message.bye("Sumita"));
