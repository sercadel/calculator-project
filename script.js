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
        return "ERROR: No dividirás por cero, humano 🧐";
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

// Actualizar el display con el valor proporcionado (con límite de longitud)
function updateDisplay(value) {
    let displayValue = value.toString();
    
    // Limitar la longitud del display para evitar desbordamiento
    if (displayValue.length > 15) {
        // Si es un número, intentar usar notación científica
        if (!isNaN(parseFloat(displayValue)) && isFinite(displayValue)) {
            displayValue = parseFloat(displayValue).toExponential(10);
        } else {
            // Si es muy largo y no es número (como mensaje de error), truncar
            displayValue = displayValue.slice(0, 15) + '...';
        }
    }
    
    display.textContent = displayValue;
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

// Eliminar el último carácter (backspace)
function backspace() {
    console.log('Backspace presionado');
    
    // Si estamos mostrando un error, limpiar todo
    if (display.textContent.includes('ERROR')) {
        clearCalculator();
        return;
    }
    
    // Si debemos resetear el display (después de un resultado), no hacemos backspace
    if (shouldResetDisplay) {
        console.log('Después de un resultado, backspace no hace nada');
        return;
    }
    
    let currentDisplay = display.textContent;
    
    // Si solo hay un carácter o es "0", resetear a 0
    if (currentDisplay.length === 1 || currentDisplay === '0') {
        updateDisplay('0');
        if (currentOperator === null) {
            firstNumber = '';
        } else {
            secondNumber = '';
        }
        return;
    }
    
    // Eliminar el último carácter
    const newDisplay = currentDisplay.slice(0, -1);
    updateDisplay(newDisplay);
    
    // Actualizar la variable correspondiente
    if (currentOperator === null) {
        firstNumber = newDisplay;
        console.log(`firstNumber actualizado a: ${firstNumber}`);
    } else {
        secondNumber = newDisplay;
        console.log(`secondNumber actualizado a: ${secondNumber}`);
    }
}

// Añadir número al display
function appendNumber(number) {
    // Si estamos mostrando un error, limpiar primero
    const currentDisplay = display.textContent;
    if (currentDisplay.includes('ERROR')) {
        clearCalculator();
    }
    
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

// Añadir punto decimal
function appendDecimal() {
    console.log('Punto decimal presionado');
    
    // Si estamos mostrando un error, limpiar primero
    if (display.textContent.includes('ERROR')) {
        clearCalculator();
    }
    
    // Si debemos resetear el display (después de un resultado)
    if (shouldResetDisplay) {
        updateDisplay('0.');
        shouldResetDisplay = false;
        if (currentOperator === null) {
            firstNumber = '0.';
        } else {
            secondNumber = '0.';
        }
        return;
    }
    
    let currentDisplay = display.textContent;
    
    // Evitar múltiples puntos decimales en el mismo número
    if (currentDisplay.includes('.')) {
        console.log('Ya hay un punto decimal, ignorando');
        return;
    }
    
    // Manejar caso especial: si el display está vacío o es 0
    let newDisplay;
    if (currentDisplay === '' || currentDisplay === '0') {
        newDisplay = '0.';
    } else {
        newDisplay = currentDisplay + '.';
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
    
    // Si estamos mostrando un error, limpiar primero
    if (display.textContent.includes('ERROR')) {
        clearCalculator();
    }
    
    // Si no hay primer número, no podemos hacer nada
    if (firstNumber === '') {
        console.log('No hay primer número, ignorando operador');
        return;
    }
    
    // Si ya hay un operador y también hay un segundo número, significa que debemos calcular primero
    if (currentOperator !== null && secondNumber !== '') {
        console.log('Calculando operación pendiente...');
        calculate(); // Calculamos la operación pendiente antes de cambiar de operador
    }
    
    // Guardar el nuevo operador
    currentOperator = operator;
    shouldResetDisplay = true;
    console.log(`Operador guardado: ${currentOperator}`);
}

// Función principal para realizar el cálculo
function calculate() {
    console.log('Ejecutando calculate()');
    console.log(`Valores: firstNumber=${firstNumber}, operator=${currentOperator}, secondNumber=${secondNumber}`);
    
    // Verificar que tenemos todos los datos necesarios
    if (currentOperator === null) {
        console.log('No hay operador para calcular');
        return;
    }
    
    if (firstNumber === '') {
        console.log('No hay primer número para calcular');
        return;
    }
    
    // Si no hay segundo número pero hay operador, usamos el primer número como segundo
    // Esto permite operaciones como "5 + ="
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
    
    // Verificar si el resultado es un número válido
    if (isNaN(result) || !isFinite(result)) {
        updateDisplay("ERROR: Operación inválida");
        firstNumber = '';
        secondNumber = '';
        currentOperator = null;
        shouldResetDisplay = true;
        return;
    }
    
    // Redondear si hay muchos decimales (máximo 6 decimales)
    let roundedResult = result;
    if (typeof result === 'number' && result.toString().length > 10) {
        roundedResult = Math.round(result * 1000000) / 1000000;
    }
    
    console.log(`Resultado procesado: ${roundedResult}`);
    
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

// ========== FUNCIONES PARA TECLADO ==========

// Manejar entrada del teclado
function handleKeyboardInput(e) {
    const key = e.key;
    console.log(`Tecla presionada: ${key}`);
    
    // Números del 0 al 9
    if (key >= '0' && key <= '9') {
        e.preventDefault(); // Prevenir que la tecla haga otras acciones
        appendNumber(key);
    }
    // Operadores
    else if (key === '+') {
        e.preventDefault();
        setOperator('+');
    }
    else if (key === '-') {
        e.preventDefault();
        setOperator('-');
    }
    else if (key === '*') {
        e.preventDefault();
        setOperator('*');
    }
    else if (key === '/') {
        e.preventDefault();
        setOperator('/');
    }
    // Enter o = para calcular
    else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    }
    // Escape o c para clear
    else if (key === 'Escape' || key === 'c' || key === 'C') {
        e.preventDefault();
        clearCalculator();
    }
    // Backspace para borrar
    else if (key === 'Backspace') {
        e.preventDefault();
        backspace();
    }
    // Punto decimal
    else if (key === '.') {
        e.preventDefault();
        appendDecimal();
    }
    // Delete también puede hacer clear (opcional)
    else if (key === 'Delete') {
        e.preventDefault();
        clearCalculator();
    }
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

// Botón decimal
decimalButton.addEventListener('click', () => {
    console.log('Botón . presionado');
    appendDecimal();
});

// Botón backspace
backspaceButton.addEventListener('click', () => {
    console.log('Botón ⌫ presionado');
    backspace();
});

// ========== SOPORTE DE TECLADO ==========
// Añadir event listener global para el teclado
window.addEventListener('keydown', handleKeyboardInput);

// Mostrar estado inicial
console.log('Estado inicial:', { firstNumber, secondNumber, currentOperator, shouldResetDisplay });
console.log('Calculadora lista para usar!');
console.log('✅ Soporte de teclado activado:');
console.log('   - Números: 0-9');
console.log('   - Operadores: + - * /');
console.log('   - Calcular: Enter o =');
console.log('   - Limpiar: Escape, C, o Delete');
console.log('   - Borrar: Backspace');
console.log('   - Decimal: .');