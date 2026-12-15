import { beforeEach, describe, expect, it } from 'vitest';
import { createServices } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Étape 2 · Rechercher un livre ou un utilisateur.
describe('LibraryManager · recherche', () => {
  let manager: LibraryManager;
  let data: ReturnType<typeof TestData.for>;

  beforeEach(() => {
    const database = seededDatabase();
    manager = new LibraryManager(createServices({ database }));
    data = TestData.for(database);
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
    const added = data.addBook('111');

    expect(manager.findBook('111')).toBe(added);
  });
});
