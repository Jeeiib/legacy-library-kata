import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Partie 1B · Tests de caractérisation : ils figent ce que le code fait AUJOURD'HUI,
// même quand c'est étrange. Les comportements suspects sont marqués « BUG ? » et seront
// tranchés pendant le refactoring (partie 2), pas ici.
describe('LibraryManager · caractérisation', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    DatabaseHelper.reset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Book.borrow appelé directement', () => {
    // BUG ? l'erreur est levée APRÈS l'enregistrement : l'emprunt refusé est quand même gardé.
    it("refuse le 4e livre d'un étudiant mais garde l'emprunt et marque le livre emprunté", () => {
      const alice = manager.findUser('Alice')!;
      const books = ['111', '222', '333', '444'].map((isbn) => TestData.addBook(isbn));
      books.slice(0, 3).forEach((book) => book.borrow(alice));

      expect(() => books[3].borrow(alice)).toThrow('Too many loans');
      expect(alice.loans).toHaveLength(4);
      expect(books[3].isBorrowed).toBe(true);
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
