import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 2 · Rechercher un livre ou un utilisateur.
describe('LibraryManager · recherche', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('trouve un livre grâce à son ISBN', () => {
    // Arrange : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque

    // Act
    const book = manager.findBook('123-456');

    // Assert
    expect(book).not.toBeNull();
    expect(book?.title).toBe('Clean Code');
  });

  it.todo('ne trouve aucun livre pour un ISBN inconnu');

  it.todo('trouve un utilisateur grâce à son nom');

  it.todo('ne trouve aucun utilisateur pour un nom inconnu');

  it.todo('trouve un livre ajouté par le test');
});
