let display = document.getElementById('display');
let historyBox = document.getElementById('history');

/* Display Functions */

function appendToDisplay(value) {

    if (
        display.value === 'Error' ||
        display.value === 'NaN'
    ) {
        display.value = '';
    }

    let lastChar = display.value.slice(-1);

    let operators = ['+', '-', '×', '÷', '*', '/', '%'];

    /* Prevent repeating operators */

    if (
        operators.includes(lastChar) &&
        operators.includes(value)
    ) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/* Scientific Functions */

function squareRoot() {

    if (
        display.value === 'Error' ||
        display.value === 'NaN'
    ) {
        display.value = '';
    }

    display.value += '√(';
}
function squareValue() {

    if (
        display.value === 'Error' ||
        display.value === 'NaN'
    ) {
        display.value = '';
    }

    display.value += '²';
}
function percentage() {

    if (
        display.value === 'Error' ||
        display.value === 'NaN'
    ) {
        display.value = '';
    }

    display.value += '%';
}

/* Calculate */

function calculateResult() {

    try {

        if (display.value.trim() === '') {
            return;
        }
/* Prevent incomplete expressions */

        let lastChar = display.value.slice(-1);

        let invalidEndings = ['+', '-', '×', '÷', '*', '/', '%', '('];

        if (invalidEndings.includes(lastChar)) {
            return;
        }

        let expression = display.value;

        /* Auto close square root bracket */

        let openRoots = (expression.match(/√\(/g) || []).length;
        let closeBrackets = (expression.match(/\)/g) || []).length;

        while (closeBrackets < openRoots) {
            expression += ')';
            closeBrackets++;
        }

        /* Auto close normal brackets */

        let openBrackets = (expression.match(/\(/g) || []).length;
        let closeNormalBrackets = (expression.match(/\)/g) || []).length;

        while (closeNormalBrackets < openBrackets) {
            expression += ')';
            closeNormalBrackets++;
        }

        let displayExpression = expression;

        /* Convert square roots */

       expression = expression.replace(/√\((.*?)\)/g, function(match, innerExpression) {

    /* Convert symbols inside square root */

    innerExpression = innerExpression.replace(/×/g, '*');
    innerExpression = innerExpression.replace(/÷/g, '/');

    let innerResult = eval(innerExpression);

    return Math.sqrt(innerResult);

});

    
        /* Convert squares */

        expression = expression.replace(/(\d+)²/g, function(match, num) {
            return Math.pow(num, 2);
        });

        expression = expression.replace(/(\d+)%(\d+)/g, function(match, num1, num2) {
            return (num1 / 100) * num2;
        });

        expression = expression.replace(/(\d+)%/g, function(match, num) {
            return num / 100;
        });

        /* Implicit multiplication */

        expression = expression.replace(/(\d)\(/g, '$1*(');
        expression = expression.replace(/\)(\d)/g, ')*$1');
        /* Convert display symbols */

        expression = expression.replace(/×/g, '*');
        expression = expression.replace(/÷/g, '/');
        let result = eval(expression);

        if (result === undefined || isNaN(result)) {
            display.value = 'Error';
            return;
        }

        historyBox.innerHTML += `
            <div>${displayExpression} = ${result}</div>
        `;
        /* Auto scroll history */

        historyBox.scrollTop = historyBox.scrollHeight;

        display.value = result;

    } catch {

        display.value = 'Error';

    }
}

/* Keyboard Support */

document.addEventListener('keydown', function(event) {

    const key = event.key;

    if (!isNaN(key) || ['+', '-', '*', '/', '.', '(', ')'].includes(key)) {
        appendToDisplay(key);
    }

    else if (key === 'Enter') {
        calculateResult();
    }

    else if (key === 'Backspace') {
        deleteLast();
    }

    else if (key.toLowerCase() === 'c') {
        clearDisplay();
    }

});

/* Dark Mode */

const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

});

/* Scientific Toggle */

const scientificToggle = document.getElementById('scientificToggle');
const scientificPanel = document.getElementById('scientificPanel');

scientificToggle.addEventListener('click', () => {

    scientificPanel.classList.toggle('hidden');

});