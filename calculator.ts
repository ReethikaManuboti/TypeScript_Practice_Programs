function calculator(a: number, b: number, op: string): number | string {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b !== 0 ? a / b : "Cannot divide by zero";
        default: return "Invalid operator";
    }
}
console.log(calculator(10, 5, '+')); 
console.log(calculator(10, 0, '/')); 
