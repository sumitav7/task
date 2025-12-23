function calculate() {
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let operator = document.getElementById("operator").value;
    let result;

    if (isNaN(n1) || isNaN(n2) || operator === "") {
        document.getElementById("result").innerText = "Please enter valid inputs";
        return;
    }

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
                document.getElementById("result").innerText =
                    "Error: Division by zero not allowed";
                return;
            }
            result = n1 / n2;
            break;

        default:
            document.getElementById("result").innerText = "Invalid operator";
            return;
    }

    document.getElementById("result").innerText = "Result: " + result;
}
