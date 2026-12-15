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
    // Assertions renforcées (partie 1B) : on vérifie le contenu, pas seulement « non nul ».
    expect(loan?.book.isbn).toBe('123-456');
    expect(loan?.user.name).toBe('Alice');

    const loans = controller.getUserLoans('Alice');
    expect(loans).toHaveLength(1);
    expect(loans?.[0].book.isbn).toBe('123-456');
  });
});
