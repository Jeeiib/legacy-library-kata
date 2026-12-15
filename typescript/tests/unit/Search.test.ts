import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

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

  it('ne trouve aucun livre pour un ISBN inconnu', () => {
    expect(manager.findBook('000-000')).toBeNull();
  });

  it('trouve un utilisateur grâce à son nom', () => {
    const user = manager.findUser('Bob');

    expect(user?.name).toBe('Bob');
    expect(user?.type).toBe('TEACHER');
  });

  it('ne trouve aucun utilisateur pour un nom inconnu', () => {
    expect(manager.findUser('Inconnu')).toBeNull();
  });

  it('trouve un livre ajouté par le test', () => {
    const added = TestData.addBook('111');

    expect(manager.findBook('111')).toBe(added);
  });
});
