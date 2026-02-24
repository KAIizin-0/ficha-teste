// calculations/validation.js

/**
 * Valida se os atributos estão entre 0 e 3
 */
export function validateAttributes(attributes) {
  for (const [key, value] of Object.entries(attributes)) {
    const num = parseInt(value);
    if (isNaN(num) || num < 0 || num > 3) {
      return { valid: false, error: `${key} deve ser entre 0 e 3` };
    }
  }
  return { valid: true };
}