// passwordUtils.js

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%";

/**
 * Toma n caracteres distintos al azar desde un conjunto
 */
export function pickUniqueRandomChars(source: string, count: number) {
  if (count > source.length) {
    throw new Error("No se pueden tomar más caracteres únicos de los disponibles.");
  }

  const chars = source.split("");
  const result = [];

  while (result.length < count) {
    const index = Math.floor(Math.random() * chars.length);
    result.push(chars[index]);
    chars.splice(index, 1);
  }

  return result;
}

export function generatePassword() {
  const letters = pickUniqueRandomChars(UPPERCASE, 3).join(""); //Obtener 3 caracteres en mayuscula aleatorios
  const numbers = pickUniqueRandomChars(DIGITS, 3).join("");  //Obtener 3 caracteres en numeros aleatorios
  const symbols = pickUniqueRandomChars(SYMBOLS, 2).join(""); //Obtener 2 caracteres en simbolos aleatorios

  return `${letters}${numbers}${symbols}`;
}

/**
 * Genera una contraseña con la versión extendida:
 * 3 letras mayúsculas + 4 dígitos + 2 símbolos
 */
export function generateExtendedPassword() {
  const letters = pickUniqueRandomChars(UPPERCASE, 3).join("");
  const numbers = pickUniqueRandomChars(DIGITS, 4).join("");
  const symbols = pickUniqueRandomChars(SYMBOLS, 2).join("");

  return `${letters}${numbers}${symbols}`;
}

/**
 * Valida si una contraseña cumple la regla base:
 * - 8 caracteres
 * - 3 letras mayúsculas distintas
 * - 3 dígitos distintos
 * - 2 símbolos distintos de ! @ # $ %
 */
export function validatePassword(password: string) {
  if (typeof password !== "string") return false;
  if (password.length !== 8) return false;

  const letters = password.slice(0, 3);
  const digits = password.slice(3, 6);
  const symbols = password.slice(6, 8);

  const lettersValid = /^[A-Z]{3}$/.test(letters) && new Set(letters).size === 3;
  const digitsValid = /^[0-9]{3}$/.test(digits) && new Set(digits).size === 3;
  const symbolsValid = /^[!@#$%]{2}$/.test(symbols) && new Set(symbols).size === 2;

  return lettersValid && digitsValid && symbolsValid;
}

/**
 * Total de contraseñas posibles:
 * 26P3 * 10P3 * 5P2
 */
export function calculateTotalPasswords() {
  return 26 * 25 * 24 * 10 * 9 * 8 * 5 * 4;
}

/**
 * Favorables para que empiece exactamente con AB:
 * A y B fijos, tercera letra distinta de A y B
 */
export function calculateFavorableAB() {
  return 1 * 1 * 24 * 10 * 9 * 8 * 5 * 4;
}

/**
 * Probabilidad de empezar exactamente con AB
 */
export function calculateProbabilityAB() {
  const favorable = calculateFavorableAB();
  const total = calculateTotalPasswords();

  return {
    favorable,
    total,
    probability: favorable / total,
    fraction: simplifyFraction(favorable, total),
    percentage: (favorable / total) * 100,
  };
}

/**
 * Nuevo total con 4 dígitos:
 * 26P3 * 10P4 * 5P2
 */
export function calculateExtendedTotalPasswords() {
  return 26 * 25 * 24 * 10 * 9 * 8 * 7 * 5 * 4;
}

/**
 * Calcula el aumento absoluto y porcentual
 */
export function calculateIncrease() {
  const original = calculateTotalPasswords();
  const extended = calculateExtendedTotalPasswords();
  const difference = extended - original;
  const percentageIncrease = (difference / original) * 100;

  return {
    original,
    extended,
    difference,
    percentageIncrease,
  };
}

/**
 * Máximo común divisor
 */
export function gcd(a: number, b: number) {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Simplifica una fracción
 */
export function simplifyFraction(numerator: number, denominator: number) {
  const divisor = gcd(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}