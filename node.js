const readline = require("readline");

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Ask first number
rl.question("Enter first number: ", function (n1) {
    n1 = parseFloat(n1);

    if (isNaN(n1)) {
        console.log("Invalid number!");
        rl.close();
        return;
    }

    // Ask operator
    rl.question("Enter operator (+, -, *, /): ", function (operator) {

        // Ask second number
        rl.question("Enter second number: ", function (n2) {
            n2 = parseFloat(n2);

            if (isNaN(n2)) {
                console.log("Invalid number!");
                rl.close();
                return;
            }

            let result;

            switch (operator) {
                case '+':
                    result = n1 + n2;
                    break;

                case '-':
                    result = n1 - n2;
                    break;

                case '*':
                    result = n1 * n2;
                    break;

                case '/':
                    if (n2 === 0) {
                        console.log("Error: Division by zero not allowed");
                        rl.close();
                        return;
                    }
                    result = n1 / n2;
                    break;

                default:
                    console.log("Invalid operator! Use +, -, *, /");
                    rl.close();
                    return;
            }

            console.log(`Result: ${n1} ${operator} ${n2} = ${result}`);
            rl.close();
        });
    });
});
