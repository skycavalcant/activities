
import { randomInt } from "./random.js";
import { checkGuess } from "./check.js";

const RANGE_MIN = 99;
const RANGE_MAX = 180;
const MAX_ATTEMPTS = 7;

function parseIntStrict(value) {
  const n = Number(value);
  return Number.isInteger(n) ? n : NaN;
}

function startGame() {
  alert(`Jogo rápido. Pense em um número entre ${RANGE_MIN} e ${RANGE_MAX}.\nVocê tem ${MAX_ATTEMPTS} tentativas. Faça por onde`);
  const target = randomInt(RANGE_MIN, RANGE_MAX);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const input = prompt(`Tentativa ${attempt}/${MAX_ATTEMPTS}\nDigite um inteiro entre ${RANGE_MIN} e ${RANGE_MAX}:`);
    if (input === null) { // usuário cancelou
      alert("Jogo cancelado.");
      return;
    }

    const guess = parseIntStrict(input.trim());
    if (!Number.isInteger(guess) || guess < RANGE_MIN || guess > RANGE_MAX) {
      alert(`Entrada inválida. Digite um inteiro entre ${RANGE_MIN} e ${RANGE_MAX}.\nEsta tentativa não será contada.`);
      attempt--; // não conta tentativa inválida
      continue;
    }

    const res = checkGuess(target, guess);
    if (res === "acertou") {
      alert(`🎉 Parabéns! Você acertou: ${target}`);
      return;
    }
    alert(res === "maior" ? "➡️ Dica: tente um número MAIOR." : "⬅️ Dica: tente um número MENOR.");
  }

  alert(`💥 Fim de jogo! Não foi dessa vez, ein?! O número era: ${target}.`);
}

startGame();