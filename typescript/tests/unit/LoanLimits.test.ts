import { beforeEach, describe, expect, it } from 'vitest';
import { createServices, type Services } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { TestData } from '../TestData.js';

// Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.
describe("limites d'emprunt", () => {
  let services: Services;
  let data: ReturnType<typeof TestData.for>;

  /** Ajoute `count` livres (ISBN 'L1', 'L2'…) et les fait emprunter un à un par `userName`. */
  function borrowNewBooks(count: number, userName: string): void {
    for (let i = 1; i <= count; i++) {
      data.addBook('L' + i);
      expect(services.loanService.createLoan('L' + i, userName)).not.toBeNull();
    }
  }

  beforeEach(() => {
    const database = seededDatabase();
    services = createServices({ database });
    data = TestData.for(database);
  });

  it('un étudiant peut emprunter 3 livres', () => {
    // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
    data.addBook('111');
    data.addBook('222');
    data.addBook('333');

    // Act
    services.loanService.createLoan('111', 'Alice');
    services.loanService.createLoan('222', 'Alice');
    services.loanService.createLoan('333', 'Alice');

    // Assert
    expect(services.loanService.listLoansFor('Alice')).toHaveLength(3);
  });

  it('un étudiant ne peut pas emprunter un 4e livre', () => {
    borrowNewBooks(3, 'Alice');
    data.addBook('444');

    expect(() => services.loanService.createLoan('444', 'Alice')).toThrow('Students max 3 loans');
    expect(services.loanService.listLoansFor('Alice')).toHaveLength(3);
  });

  it('un enseignant peut emprunter 5 livres', () => {
    borrowNewBooks(5, 'Bob');

    expect(services.loanService.listLoansFor('Bob')).toHaveLength(5);
  });

  it('un enseignant ne peut pas emprunter un 6e livre', () => {
    borrowNewBooks(5, 'Bob');
    data.addBook('666');

    expect(() => services.loanService.createLoan('666', 'Bob')).toThrow('Teachers max 5 loans');
    expect(services.loanService.listLoansFor('Bob')).toHaveLength(5);
  });

  it("un invité ne peut emprunter qu'un seul livre", () => {
    data.addUser('Gaston', 'GUEST');
    borrowNewBooks(1, 'Gaston');
    data.addBook('222');

    expect(() => services.loanService.createLoan('222', 'Gaston')).toThrow('Guests max 1 loan');
    expect(services.loanService.listLoansFor('Gaston')).toHaveLength(1);
  });

  it('un bibliothécaire ne peut pas emprunter un 11e livre', () => {
    data.addUser('Lucie', 'LIBRARIAN');
    borrowNewBooks(10, 'Lucie');
    data.addBook('1111');

    expect(() => services.loanService.createLoan('1111', 'Lucie')).toThrow('Librarians max 10 loans');
    expect(services.loanService.listLoansFor('Lucie')).toHaveLength(10);
  });

  it('un emprunt refusé laisse le livre disponible', () => {
    data.addUser('Gaston', 'GUEST');
    borrowNewBooks(1, 'Gaston');
    const refused = data.addBook('222');

    expect(() => services.loanService.createLoan('222', 'Gaston')).toThrow('Guests max 1 loan');
    expect(refused.isBorrowed).toBe(false);
  });
});
