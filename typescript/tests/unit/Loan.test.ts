import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Étape 3 · Emprunter un livre avec createLoan.
describe('LibraryManager · emprunter un livre', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('un étudiant emprunte un livre disponible', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = manager.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    expect(loan?.book.isbn).toBe('123-456');
    expect(loan?.user.name).toBe('Alice');
  });

  it("le livre emprunté n'est plus disponible", () => {
    manager.createLoan('123-456', 'Alice');

    expect(manager.findBook('123-456')?.isBorrowed).toBe(true);
  });

  it("l'emprunt apparaît dans la liste des emprunts de l'utilisateur", () => {
    manager.createLoan('123-456', 'Alice');

    const loans = manager.listLoansFor('Alice');
    expect(loans).toHaveLength(1);
    expect(loans?.[0].book.isbn).toBe('123-456');
  });

  it('la date de retour est dans 14 jours', () => {
    const loan = manager.createLoan('123-456', 'Alice');

    expect(loan).not.toBeNull();
    expect(TestData.daysBetween(new Date(), loan!.dueDate)).toBe(14);
  });

  it("refuse d'emprunter un livre inconnu", () => {
    expect(manager.createLoan('000-000', 'Alice')).toBeNull();
    expect(manager.listLoansFor('Alice')).toHaveLength(0);
  });

  it('refuse un emprunt pour un utilisateur inconnu', () => {
    expect(manager.createLoan('123-456', 'Inconnu')).toBeNull();
    expect(manager.findBook('123-456')?.isBorrowed).toBe(false);
  });

  it("refuse d'emprunter un livre déjà emprunté", () => {
    manager.createLoan('123-456', 'Bob');

    expect(manager.createLoan('123-456', 'Alice')).toBeNull();
    expect(manager.listLoansFor('Alice')).toHaveLength(0);
  });

  it('refuse de prêter un livre numérique', () => {
    expect(() => manager.createLoan('999-888', 'Alice')).toThrow('Cannot borrow EBooks!');
    expect(manager.listLoansFor('Alice')).toHaveLength(0);
  });
});
