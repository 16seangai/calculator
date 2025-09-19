let operand1 = null;
let operator = null;
let operand2 = null;
let mostRecentWasOperator = false;
let shouldResetDisplay = false;

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return 'NaN'
    }
    return a / b;
}

function mod(a, b) {
    return a % b;
}

function operate(operator, a, b) {
    let result;
    switch (operator) {
        case '+': result = add(a, b); break;
        case '-': result = subtract(a, b); break;
        case '×': result = multiply(a, b); break;
        case '÷': result = divide(a, b); break;
        case '%': result = mod(a, b); break;
    }
    return result;
}

function fullReset() {
    operand1 = null;
    operator = null;
    operand2 = null;
    mostRecentWasOperator = false;
    shouldResetDisplay = false;
}

function resetDisplay() {
    shouldResetDisplay = true;
    decimalButton.disabled = false;
}

const display = document.querySelector('.display');
const buttons = document.querySelector('.buttons');
const decimalButton = document.querySelector('#decimal')

buttons.addEventListener('click', (e) => {
    const target = e.target;

    if (target.tagName !== 'BUTTON' || !target.textContent) return;

    target.classList.add('active');
    setTimeout(() => target.classList.remove('active'), 100);

    const value = target.textContent;

    switch (value) {
        case 'C':
            display.textContent = '0';
            fullReset();
            break;

        case '⌫':
            display.textContent = display.textContent.slice(0, -1) || '0';
            break;

        case '%':
        case '÷':
        case '×':
        case '-':
        case '+':
            if (mostRecentWasOperator) {
                operator = value;
            } else if (operator) {
                operand2 = parseFloat(display.textContent);
                result = operate(operator, operand1, operand2);
                display.textContent = result;
                operand1 = result;
                operator = value;
            } else {
                operand1 = parseFloat(display.textContent);
                operator = value;
            }
            mostRecentWasOperator = true;
            resetDisplay();
            break;

        case '=':
            if (operator) {
                operand2 = parseFloat(display.textContent);
                result = operate(operator, operand1, operand2)
                display.textContent = result;
                fullReset();
            }
            resetDisplay();
            break;

        case '.':
            if (shouldResetDisplay) {
                display.textContent = '0' + value;
                shouldResetDisplay = false;
            } else {
                display.textContent = display.textContent + value;
            }
            decimalButton.disabled = true;
            break;

        default:
            if (shouldResetDisplay) {
                display.textContent = value;
                shouldResetDisplay = false;
            } else {
               display.textContent = display.textContent === '0' ? value : display.textContent + value;
            }
            mostRecentWasOperator = false;
            break;
    }
});