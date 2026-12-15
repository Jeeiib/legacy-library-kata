import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 5 · Réserver un livre avec reserve.
describe('LibraryManager · réservations', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it("on peut réserver un livre emprunté par quelqu'un d'autre", () => {
    // Arrange : Bob emprunte « Clean Code »
    manager.createLoan('123-456', 'Bob');

    // Act : Alice le réserve
    const reserved = manager.reserve('123-456', 'Alice');

    // Assert
    expect(reserved).toBe(true);
  });

  it('on ne peut pas réserver un livre disponible', () => {
    expect(manager.reserve('123-456', 'Alice')).toBe(false);
  });

  it('on ne peut pas réserver un livre inconnu', () => {
    expect(manager.reserve('000-000', 'Alice')).toBe(false);
  });

  it("on ne peut pas réserver un livre qu'on a soi-même emprunté", () => {
    manager.createLoan('123-456', 'Alice');

    expect(manager.reserve('123-456', 'Alice')).toBe(false);
  });
});
