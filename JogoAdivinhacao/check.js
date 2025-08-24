export const checkGuess = (target, guess) => {
    if (guess == target) {
        return 'Acertou!';
    } else if (guess < target){
        return 'maior';
    } else {
        return 'menor'
    }
}