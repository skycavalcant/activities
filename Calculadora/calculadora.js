function calculadora(num1, num2, op){

    switch(op){
        case '+': return num1 + num2;
        case '-': return num1 - num2;
        case '*': return num1 * num2;
        case '/': {
            if (num2 == 0){
                return 'erro'
            }
            else {
                return num1 / num2;
            }
        }
    }
}

console.log(calculadora(1, 2, '+'));