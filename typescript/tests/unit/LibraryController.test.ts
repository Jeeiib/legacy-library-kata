import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryController } from '../../src/LibraryController.js';

// Test d'origine du projet. Partie libre : que vérifie-t-il vraiment ?
describe('LibraryController', () => {
  beforeEach(() => {
    DatabaseHelper.reset();
  });

  it('testCreateLoanAndList', () => {
    const controller = new LibraryController();

    const req: Record<string, string> = {};
    req['isbn'] = '123-456';
    req['userName'] = 'Alice';

    const loan = controller.createLoan(req);
    // Weak assertion: just checks not null
    expect(loan).not.toBeNull();

    const loans = controller.getUserLoans('Alice');
    expect(loans != null && loans.length >= 1).toBe(true);
  });
});
