/*   Before Refactor --- 
  function diceRoll() {
  const min = 1;
  const max = 6;
  return Math.floor(Math.random() * (max + 1 - min) + min);
}

export function diceHandValue() {
  const die1 = diceRoll();
  const die2 = diceRoll();
  if (die1 === die2) {
    // one pair
    return 100 + die1;
  } else {
    // high die
    return Math.max(die1, die2);
  }
}
*/


// Refactored 
const MIN = 1;
const MAX = 6;

export function diceRoll(random = Math.random) {
  return Math.floor(random() * (MAX + 1 - MIN) + MIN);
}

export function scoreHand(die1, die2) {
  if (die1 === die2) {

    return 100 + die1;
  } else {

    return Math.max(die1, die2);
  }
}

export function diceHandValue(random = Math.random) {
  const die1 = diceRoll(random);
  const die2 = diceRoll(random);
  return scoreHand(die1, die2);
}