// calculations/derived-stats.js
import { calculateAttributeModifier } from './attribute-modifier.js';

/**
 * Calcula Pontos de Vida (VIDA)
 * Base: 12 pontos
 * Corpo 2: +2 | Corpo 3: +4
 */
export function calculateVida(corpo) {
  const base = 12;
  if (corpo >= 3) return base + 4;
  if (corpo >= 2) return base + 2;
  return base;
}

/**
 * Calcula Pontos de Éter
 * Base: 7 pontos
 * Éter 2: +2 | Éter 3: +4
 * Inteligência 2: +1
 */
export function calculateEter(eter, inteligencia) {
  let base = 7;
  
  if (eter >= 3) base += 4;
  else if (eter >= 2) base += 2;
  
  if (inteligencia >= 2) base += 1;
  
  return base;
}

/**
 * Calcula Ações e Movimentos
 * Base: 2 ações padrão + 1 movimento
 * Agilidade 2: +1 movimento
 * Agilidade 3: +1 ação
 */
export function calculateActions(agilidade) {
  let actions = 2;
  let movements = 1;
  
  if (agilidade >= 3) actions += 1;
  if (agilidade >= 2) movements += 1;
  
  return { actions, movements };
}

/**
 * Calcula bônus de Vontade
 * +1 em testes de resistência mental e corrupção por ponto de Vontade
 */
export function calculateWillpowerBonus(vontade) {
  return vontade;
}

/**
 * Calcula Corrupção
 * Começa em 0, aumenta conforme exposição/implantes
 */
export function calculateCorruption(baseCorruption = 0) {
  return baseCorruption;
}

/**
 * Calcula todos os recursos derivados de uma vez
 */
export function calculateAllDerivedStats(attributes) {
  const { corpo, agilidade, inteligencia, vontade, eter } = attributes;
  
  return {
    vida: calculateVida(corpo),
    eter: calculateEter(eter, inteligencia),
    actions: calculateActions(agilidade).actions,
    movements: calculateActions(agilidade).movements,
    willpowerBonus: calculateWillpowerBonus(vontade),
    corruption: calculateCorruption()
  };
}