document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const display = document.getElementById('display');
    const clearButton = document.getElementById('clear-button');
    const equalsButton = document.getElementById('equals-button');
    const numberButtons = document.querySelectorAll('.number-button');
    const operatorButtons = document.querySelectorAll('.operator-button');

    // Calculator State
    let currentInput = '';   // Start blank for UX
    let previousInput = '';
    let operator = null;
    let waitingForSecondOperand = false;

    // Update display function (UX-friendly)
    function updateDisplay() {
        if (operator && previousInput !== '') {
            display.textContent = `${previousInput} ${operator} ${currentInput}`;
        } else {
            display.textContent = currentInput || '';  // blank if empty
        }
    }

    function calculate(firstOperand, secondOperand, operator) {
        firstOperand = parseFloat(firstOperand);
        secondOperand = parseFloat(secondOperand);

        if (operator === '+') return firstOperand + secondOperand;
        if (operator === '-') return firstOperand - secondOperand;
        if (operator === '*') return firstOperand * secondOperand;
        if (operator === '/') return firstOperand / secondOperand;

        return secondOperand;
    }

    // Number button click
    numberButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const digit = event.target.textContent;

            if (waitingForSecondOperand) {
                currentInput = digit;
                waitingForSecondOperand = false;
            } else {
                currentInput = currentInput === '' ? digit : currentInput + digit;
            }

            updateDisplay();
        });
    });

    // Operator button click
    operatorButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const nextOperator = event.target.textContent;

            if (operator && !waitingForSecondOperand) {
                const result = calculate(previousInput, currentInput || previousInput, operator);
                previousInput = String(result);
                currentInput = '';
            } else {
                previousInput = currentInput || previousInput;
                currentInput = '';
            }

            operator = nextOperator;
            waitingForSecondOperand = true;
            updateDisplay();
        });
    });

    // Clear button
    clearButton.addEventListener('click', () => {
        currentInput = '';
        previousInput = '';
        operator = null;
        waitingForSecondOperand = false;
        updateDisplay();
    });

    // Equals button
    equalsButton.addEventListener('click', () => {
        if (operator && previousInput !== '') {
            currentInput = String(calculate(previousInput, currentInput || previousInput, operator));
            operator = null;
            previousInput = '';
            waitingForSecondOperand = false;
            updateDisplay();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (event) => {
        const key = event.key;

        if (/[0-9]/.test(key)) {
            const numberButton = Array.from(numberButtons).find(button => button.textContent === key);
            if (numberButton) numberButton.click();
        } else if (['+', '-', '*', '/'].includes(key)) {
            const operatorButton = Array.from(operatorButtons).find(button => button.textContent === key);
            if (operatorButton) operatorButton.click();
        } else if (key === 'Enter' || key === '=') {
            equalsButton.click();
        } else if (key === 'Escape' || key === 'Backspace') {
            clearButton.click();
        }
    });

    // Initialize display (blank)
    updateDisplay();
});


// document.addEventListener('DOMContentLoaded', () => {
//     // DOM Elements
//     const display = document.getElementById('display');
//     const clearButton = document.getElementById('clear-button');
//     const equalsButton = document.getElementById('equals-button');
//     const numberButtons = document.querySelectorAll('.number-button');
//     const operatorButtons = document.querySelectorAll('.operator-button');

//     // Calculator State
//     let currentInput = '0';
//     let previousInput = '';
//     let operator = null;
//     let waitingForSecondOperand = false;

//     // Update display function
//     function updateDisplay() {
//         display.textContent = currentInput;
//     }

//     function calculate(firstOperand, secondOperand, operator) {
//         firstOperand = parseFloat(firstOperand);
//         secondOperand = parseFloat(secondOperand);

//         if (operator === '+') return firstOperand + secondOperand;
//         if (operator === '-') return firstOperand - secondOperand;
//         if (operator === '*') return firstOperand * secondOperand;
//         if (operator === '/') return firstOperand / secondOperand;

//         return secondOperand; // Default case
//     }

//     // Event Listeners
//     numberButtons.forEach(button => {
//         button.addEventListener('click', (event) => {
//             const digit = event.target.textContent;

//             if (waitingForSecondOperand === true) {
//                 currentInput = digit;
//                 waitingForSecondOperand = false;
//             } else {
//                 currentInput = currentInput === '0' ? digit : currentInput + digit;
//             }
//             updateDisplay();
//         });
//     });

//     operatorButtons.forEach(button => {
//         button.addEventListener('click', (event) => {
//             const nextOperator = event.target.textContent;

//             if (operator && !waitingForSecondOperand) {
//                 const result = calculate(previousInput, currentInput, operator);
//                 currentInput = String(result);
//                 updateDisplay();
//             }

//             previousInput = currentInput;
//             operator = nextOperator;
//             waitingForSecondOperand = true;
//         });
//     });

//     clearButton.addEventListener('click', () => {
//         currentInput = '0';
//         previousInput = '';
//         operator = null;
//         waitingForSecondOperand = false;
//         updateDisplay();
//     });

//     equalsButton.addEventListener('click', () => {
//         if (operator && previousInput !== '') {
//             currentInput = String(calculate(previousInput, currentInput, operator));
//             operator = null;
//             previousInput = '';
//             waitingForSecondOperand = false;
//             updateDisplay();
//         }
//     });

//     document.addEventListener('keydown', (event) => {
//         const key = event.key;

//         if (/[0-9]/.test(key)) {
//             // Number keys
//             const numberButton = Array.from(numberButtons).find(button => button.textContent === key);
//             if (numberButton) {
//                 numberButton.click();
//             }
//         } else if (['+', '-', '*', '/'].includes(key)) {
//             // Operator keys
//             const operatorButton = Array.from(operatorButtons).find(button => button.textContent === key);
//             if (operatorButton) {
//                 operatorButton.click();
//             }
//         } else if (key === 'Enter' || key === '=') {
//             // Equals key
//             equalsButton.click();
//         } else if (key === 'Escape' || key === 'Backspace') {
//             // Clear key
//             clearButton.click();
//         }
//     });

//     // Initialize display
//     updateDisplay();
// });
