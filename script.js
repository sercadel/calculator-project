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

// Probar las funciones en consola
console.log('Prueba de suma:', add(5, 3)); // Debería mostrar 8
console.log('Prueba de operate:', operate('+', 5, 3)); // Debería mostrar 8