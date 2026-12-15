import { beforeEach, describe, expect, it } from 'vitest';
import { createServices } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.
describe("LibraryManager · limites d'emprunt", () => {
  let manager: LibraryManager;
  let data: ReturnType<typeof TestData.for>;

  /** Ajoute `count` livres (ISBN 'L1', 'L2'…) et les fait emprunter un à un par `userName`. */
  function borrowNewBooks(count: number, userName: string): void {
    for (let i = 1; i <= count; i++) {
      data.addBook('L' + i);
      expect(manager.createLoan('L' + i, userName)).not.toBeNull();
    }
  }

  beforeEach(() => {
    const database = seededDatabase();
    manager = new LibraryManager(createServices({ database }));
    data = TestData.for(database);
  });

  it('un étudiant peut emprunter 3 livres', () => {
    // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
    data.addBook('111');
    data.addBook('222');
    data.addBook('333');

    // Act
    manager.createLoan('111', 'Alice');
    manager.createLoan('222', 'Alice');
    manager.createLoan('333', 'Alice');

    // Assert
    expect(manager.listLoansFor('Alice')).toHaveLength(3);
  });

  it('un étudiant ne peut pas emprunter un 4e livre', () => {
    borrowNewBooks(3, 'Alice');
    data.addBook('444');

    expect(() => manager.createLoan('444', 'Alice')).toThrow('Students max 3 loans');
    expect(manager.listLoansFor('Alice')).toHaveLength(3);
  });

  it('un enseignant peut emprunter 5 livres', () => {
    borrowNewBooks(5, 'Bob');

    expect(manager.listLoansFor('Bob')).toHaveLength(5);
  });

  it('un enseignant ne peut pas emprunter un 6e livre', () => {
    borrowNewBooks(5, 'Bob');
    data.addBook('666');

    expect(() => manager.createLoan('666', 'Bob')).toThrow('Teachers max 5 loans');
    expect(manager.listLoansFor('Bob')).toHaveLength(5);
  });

  it("un invité ne peut emprunter qu'un seul livre", () => {
    data.addUser('Gaston', 'GUEST');
    borrowNewBooks(1, 'Gaston');
    data.addBook('222');

    expect(() => manager.createLoan('222', 'Gaston')).toThrow('Guests max 1 loan');
    expect(manager.listLoansFor('Gaston')).toHaveLength(1);
  });

  it('un bibliothécaire ne peut pas emprunter un 11e livre', () => {
    data.addUser('Lucie', 'LIBRARIAN');
    borrowNewBooks(10, 'Lucie');
    data.addBook('1111');

    expect(() => manager.createLoan('1111', 'Lucie')).toThrow('Librarians max 10 loans');
    expect(manager.listLoansFor('Lucie')).toHaveLength(10);
  });

  it('un emprunt refusé laisse le livre disponible', () => {
    data.addUser('Gaston', 'GUEST');
    borrowNewBooks(1, 'Gaston');
    const refused = data.addBook('222');

    expect(() => manager.createLoan('222', 'Gaston')).toThrow('Guests max 1 loan');
    expect(refused.isBorrowed).toBe(false);
  });
});
