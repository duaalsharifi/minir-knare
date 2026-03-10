function getNumbers() {
    const num1 = parseFloat(document.getElementById("num1").value) || 0;
    const num2 = parseFloat(document.getElementById("num2").value) || 0;
    document.getElementById("warning").innerHTML = "";
    return { num1, num2 };
}

function displayResult(result) {
    const resultEl = document.getElementById("result");
    resultEl.textContent = "Resultat: " + (Number.isInteger(result) ? result : result.toFixed(2));
}

function add() {
    const { num1, num2 } = getNumbers();
    displayResult(num1 + num2);
}

function subtract() {
    const { num1, num2 } = getNumbers();
    displayResult(num1 - num2);
}

function multiply() {
    const { num1, num2 } = getNumbers();
    displayResult(num1 * num2);
}

function divide() {
    const { num1, num2 } = getNumbers();

    if (num2 === 0) {
        document.getElementById("result").textContent = "Resultat: -";
        
        const warning = document.createElement("p");
        warning.textContent = "⚠️ Du kan inte dela med 0!";
        document.getElementById("warning").appendChild(warning);
        return;
    }

    displayResult(num1 / num2);
}
