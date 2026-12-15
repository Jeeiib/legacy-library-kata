import { BookAlreadyBorrowedError, LoanTargetNotFoundError } from '../../src/errors.js';
import { beforeEach, describe, expect, it } from 'vitest';
import { createServices, type Services } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { TestData } from '../TestData.js';

// Étape 3 · Emprunter un livre avec createLoan.
describe('emprunter un livre', () => {
  let services: Services;

  beforeEach(() => {
    const database = seededDatabase();
    services = createServices({ database });
  });

  it('un étudiant emprunte un livre disponible', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = services.loanService.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    expect(loan?.book.isbn).toBe('123-456');
    expect(loan?.user.name).toBe('Alice');
  });

  it("le livre emprunté n'est plus disponible", () => {
    services.loanService.createLoan('123-456', 'Alice');

    expect(services.bookService.findBook('123-456')?.isBorrowed).toBe(true);
  });

  it("l'emprunt apparaît dans la liste des emprunts de l'utilisateur", () => {
    services.loanService.createLoan('123-456', 'Alice');

    const loans = services.loanService.listLoansFor('Alice');
    expect(loans).toHaveLength(1);
    expect(loans?.[0].book.isbn).toBe('123-456');
  });

  it('la date de retour est dans 14 jours', () => {
    const loan = services.loanService.createLoan('123-456', 'Alice');

    expect(loan).not.toBeNull();
    expect(TestData.daysBetween(new Date(), loan!.dueDate)).toBe(14);
  });

  it("refuse d'emprunter un livre inconnu", () => {
    expect(() => services.loanService.createLoan('000-000', 'Alice')).toThrow(new LoanTargetNotFoundError('Book 000-000 not found'));
    expect(services.loanService.listLoansFor('Alice')).toHaveLength(0);
  });

  it('refuse un emprunt pour un utilisateur inconnu', () => {
    expect(() => services.loanService.createLoan('123-456', 'Inconnu')).toThrow(new LoanTargetNotFoundError('User Inconnu not found'));
    expect(services.bookService.findBook('123-456')?.isBorrowed).toBe(false);
  });

  it("refuse d'emprunter un livre déjà emprunté", () => {
    services.loanService.createLoan('123-456', 'Bob');

    expect(() => services.loanService.createLoan('123-456', 'Alice')).toThrow(BookAlreadyBorrowedError);
    expect(services.loanService.listLoansFor('Alice')).toHaveLength(0);
  });

  it('refuse de prêter un livre numérique', () => {
    expect(() => services.loanService.createLoan('999-888', 'Alice')).toThrow('Cannot borrow EBooks!');
    expect(services.loanService.listLoansFor('Alice')).toHaveLength(0);
  });
});
