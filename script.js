console.log('JavaScript cargado correctamente');

// Funciones matemáticas básicas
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
    return a / b;
}

// Función que ejecuta la operación según el operador
function operate(operator, num1, num2) {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    
    switch (operator) {
        case '+': return add(a, b);
        case '-': return subtract(a, b);
        case '*': return multiply(a, b);
        case '/': return divide(a, b);
        default: return b;
    }
}

// ========== VARIABLES DE ESTADO ==========
let firstNumber = '';      // Primer número ingresado
let secondNumber = '';     // Segundo número ingresado
let currentOperator = null; // Operador seleccionado (+, -, *, /)
let shouldResetDisplay = false; // Controla si al presionar un número debe reiniciar la pantalla

// ========== ELEMENTOS DEL DOM ==========
const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');
const clearButton = document.querySelector('.clear');
const backspaceButton = document.querySelector('.backspace');
const decimalButton = document.querySelector('.decimal');

// ========== FUNCIONES PRINCIPALES ==========

// Actualizar el display con el valor proporcionado
function updateDisplay(value) {
    display.textContent = value;
}

// Añadir número al display (versión básica por ahora)
function appendNumber(number) {
    // Si debemos resetear el display (porque venimos de un resultado)
    if (shouldResetDisplay) {
        updateDisplay(number);
        shouldResetDisplay = false;
        if (currentOperator === null) {
            firstNumber = number;
        } else {
            secondNumber = number;
        }
        return;
    }
    
    let currentDisplay = display.textContent;
    
    // Evitar múltiples ceros al inicio
    if (currentDisplay === '0' && number === '0') return;
    
    // Reemplazar el 0 inicial si es necesario
    let newDisplay;
    if (currentDisplay === '0' && number !== '.') {
        newDisplay = number;
    } else {
        newDisplay = currentDisplay + number;
    }
    
    updateDisplay(newDisplay);
    
    // Actualizar la variable correspondiente
    if (currentOperator === null) {
        firstNumber = newDisplay;
    } else {
        secondNumber = newDisplay;
    }
}

// ========== EVENT LISTENERS ==========

// Botones numéricos
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const number = button.textContent;
        console.log(`Número presionado: ${number}`); // Para debugging
        appendNumber(number);
    });
});

// Mostrar estado actual en consola para debugging (opcional)
console.log('Estado inicial:', { firstNumber, secondNumber, currentOperator, shouldResetDisplay });