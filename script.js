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
    // Manejo de división por cero
    if (b === 0) {
        return "ERROR: No se puede dividir por cero";
    }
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

// Limpiar completamente la calculadora
function clearCalculator() {
    console.log('Limpiando calculadora...');
    
    // Resetear todas las variables de estado
    firstNumber = '';
    secondNumber = '';
    currentOperator = null;
    shouldResetDisplay = false;
    
    // Resetear display a 0
    updateDisplay('0');
    
    console.log('Calculadora limpiada. Estado:', { firstNumber, secondNumber, currentOperator, shouldResetDisplay });
}

// Añadir número al display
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

// Establecer el operador cuando se presiona un botón de operación
function setOperator(operator) {
    console.log(`Operador presionado: ${operator}`);
    console.log(`Estado actual - firstNumber: ${firstNumber}, secondNumber: ${secondNumber}, currentOperator: ${currentOperator}`);
    
    // Si ya hay un operador y también hay un segundo número, significa que debemos calcular primero
    if (currentOperator !== null && secondNumber !== '') {
        console.log('Calculando operación pendiente...');
        calculate(); // Calculamos la operación pendiente antes de cambiar de operador
    }
    
    // Si no hay operador actual, o acabamos de calcular, guardamos el nuevo
    currentOperator = operator;
    shouldResetDisplay = true;
    console.log(`Operador guardado: ${currentOperator}`);
}

// Función principal para realizar el cálculo
function calculate() {
    console.log('Ejecutando calculate()');
    console.log(`Valores: firstNumber=${firstNumber}, operator=${currentOperator}, secondNumber=${secondNumber}`);
    
    // Verificar que tenemos todos los datos necesarios
    if (currentOperator === null || firstNumber === '') {
        console.log('Faltan datos para calcular');
        return;
    }
    
    // Si no hay segundo número pero hay operador, usamos el primer número como segundo
    if (secondNumber === '') {
        console.log('No hay segundo número, usando el primero como segundo');
        secondNumber = firstNumber;
    }
    
    // Realizar la operación
    const result = operate(currentOperator, firstNumber, secondNumber);
    console.log(`Resultado de la operación: ${result}`);
    
    // Manejar errores (como división por cero)
    if (typeof result === 'string' && result.includes('ERROR')) {
        updateDisplay(result);
        // Resetear el estado después de un error
        firstNumber = '';
        secondNumber = '';
        currentOperator = null;
        shouldResetDisplay = true;
        return;
    }
    
    // Redondear si hay muchos decimales (máximo 6 decimales)
    const roundedResult = Math.round(result * 1000000) / 1000000;
    console.log(`Resultado redondeado: ${roundedResult}`);
    
    // Mostrar el resultado en el display
    updateDisplay(roundedResult);
    
    // Preparar para la siguiente operación
    // El resultado se convierte en el primer número para posibles operaciones encadenadas
    firstNumber = roundedResult.toString();
    secondNumber = '';
    currentOperator = null;
    shouldResetDisplay = true;
    
    console.log(`Estado después de calcular: firstNumber=${firstNumber}, shouldResetDisplay=${shouldResetDisplay}`);
}

// ========== EVENT LISTENERS ==========

// Botones numéricos
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const number = button.textContent;
        console.log(`Número presionado: ${number}`);
        appendNumber(number);
    });
});

// Botones de operador
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operator = button.textContent;
        setOperator(operator);
    });
});

// Botón equals
equalsButton.addEventListener('click', () => {
    console.log('Botón = presionado');
    calculate();
});

// Botón clear
clearButton.addEventListener('click', () => {
    console.log('Botón C presionado');
    clearCalculator();
});

// Mostrar estado inicial
console.log('Estado inicial:', { firstNumber, secondNumber, currentOperator, shouldResetDisplay });