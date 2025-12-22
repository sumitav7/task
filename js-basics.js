
var company = "dsignpalette";
let duration = 4; 
const country = "India";

let internName = "Sumita";     // String
let stipend = 0;            // Number
let isPaidInternship = false;   // Boolean
let project = null;            // Null
let certificate;               // Undefined

console.log(typeof internName);
console.log(typeof stipend);
console.log(typeof isPaidInternship);
console.log(typeof project);
console.log(typeof certificate);


let message = `Hello, my name is ${internName}.
I am doing an internship at ${company}.
Duration: ${duration} months.
Paid Internship: ${isPaidInternship}.
Country: ${country}.`;

console.log(message);

let stipendString = "0";
let convertedStipend = Number(stipendString);
console.log(convertedStipend);
console.log(typeof convertedStipend);


console.log(Boolean(1));        
console.log(Boolean(0));        
console.log(Boolean(""));      
console.log(Boolean("Intern")); 
