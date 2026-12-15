import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createServices } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Partie 1B · Tests de caractérisation : ils figent ce que le code fait AUJOURD'HUI,
// même quand c'est étrange. Les comportements suspects sont marqués « BUG ? » et seront
// tranchés pendant le refactoring (partie 2), pas ici.
describe('LibraryManager · caractérisation', () => {
  let manager: LibraryManager;
  let data: ReturnType<typeof TestData.for>;

  beforeEach(() => {
    const database = seededDatabase();
    manager = new LibraryManager(createServices({ database }));
    data = TestData.for(database);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('emprunt refusé par la limite', () => {
    // Avant : Book.borrow enregistrait l'emprunt puis levait l'erreur (emprunt fantôme).
    // Maintenant : la limite est vérifiée avant, rien n'est enregistré.
    it("refuse le 4e livre d'un étudiant sans enregistrer d'emprunt ni marquer le livre emprunté", () => {
      const books = ['111', '222', '333', '444'].map((isbn) => data.addBook(isbn));
      books.slice(0, 3).forEach((book) => manager.createLoan(book.isbn, 'Alice'));

      expect(() => manager.createLoan('444', 'Alice')).toThrow('Students max 3 loans');
      expect(manager.listLoansFor('Alice')).toHaveLength(3);
      expect(books[3].isBorrowed).toBe(false);
    });
  });

  describe('computeFine', () => {
    // Le montant dépend de Math.random : impossible à tester sans maîtriser le hasard.
    // Pour le rendre testable, il faudrait injecter la source d'aléa (ou supprimer ce calcul absurde).
    it.each([
      { tirage: 0.9, amende: 0 },
      { tirage: 0.1, amende: 5 },
    ])('renvoie $amende quand le tirage aléatoire vaut $tirage', ({ tirage, amende }) => {
      vi.spyOn(Math, 'random').mockReturnValue(tirage);

      expect(manager.computeFine('123-456', 'Alice')).toBe(amende);
    });
  });
});
