import { describe, expect, it } from 'vitest';
import { Calculator } from '../../src/Calculator.js';

// Étape 1 · Échauffement : les calculs de Calculator.
// Des fonctions simples : on leur donne des nombres, elles renvoient un résultat.
describe('Calculator', () => {
  const calculator = new Calculator();

  it('additionne deux nombres', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = calculator.add(a, b);

    // Assert
    expect(result).toBe(5);
  });

  it('soustrait deux nombres', () => {
    expect(calculator.sub(7, 2)).toBe(5);
  });

  it('multiplie deux nombres', () => {
    expect(calculator.mul(4, 3)).toBe(12);
  });

  it('divise deux nombres entiers, sans garder les décimales (7 / 2 = 3)', () => {
    expect(calculator.div(7, 2)).toBe(3);
  });

  it('refuse une division par zéro', () => {
    expect(() => calculator.div(7, 0)).toThrow('Division by zero');
  });
});
