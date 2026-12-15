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

  it.todo('soustrait deux nombres');

  it.todo('multiplie deux nombres');

  it.todo('divise deux nombres entiers, sans garder les décimales (7 / 2 = 3)');

  it.todo('refuse une division par zéro');
});
