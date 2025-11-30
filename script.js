const display = document.getElementById('display');
const history = document.getElementById('history');

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
    history.innerText = '';
}

function calculate() {
    try {
        const expression = display.value;
        const result = parseExpression(expression);
        history.innerText = `${expression} = ${result}`;
        display.value = result;
    } catch (error) {
        display.value = 'Error';
        setTimeout(clearDisplay, 1000);
    }
}

function parseExpression(expression) {
    expression = expression.replace(/×/g, '*');
    const tokens = expression.match(/(\d+\.?\d*|[+\-*/])/g) || [];
    let result = parseFloat(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const operand = parseFloat(tokens[i + 1]);
        if (isNaN(operand)) throw new Error('Invalid operand');

        switch (operator) {
            case '+': result += operand; break;
            case '-': result -= operand; break;
            case '*': result *= operand; break;
            case '/':
                if (operand === 0) throw new Error('Division by zero');
                result /= operand;
                break;
            default: throw new Error('Invalid operator');
        }
    }
    return Number(result.toFixed(8));
}

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key)) appendToDisplay(key);
    else if (key === '+' || key === '-' || key === '*' || key === '/') appendToDisplay(key);
    else if (key === '.') appendToDisplay('.');
    else if (key === 'Enter') calculate();
    else if (key === 'Escape') clearDisplay();
    else if (key === 'Backspace') display.value = display.value.slice(0, -1);
});