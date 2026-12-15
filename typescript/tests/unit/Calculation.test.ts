import { describe, expect, it } from 'vitest';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 1 · Échauffement : les calculs de LibraryManager.
// Des fonctions simples : on leur donne des nombres, elles renvoient un résultat.
describe('LibraryManager · calculs', () => {
  const manager = new LibraryManager();

  it('additionne deux nombres', () => {
    // Arrange
    const a = 2;
    const b = 3;

    // Act
    const result = manager.add(a, b);

    // Assert
    expect(result).toBe(5);
  });

  it('soustrait deux nombres', () => {
    expect(manager.sub(7, 2)).toBe(5);
  });

  it('multiplie deux nombres', () => {
    expect(manager.mul(4, 3)).toBe(12);
  });

  it('divise deux nombres entiers, sans garder les décimales (7 / 2 = 3)', () => {
    expect(manager.div(7, 2)).toBe(3);
  });

  it('refuse une division par zéro', () => {
    expect(() => manager.div(7, 0)).toThrow('Division by zero');
  });
});
