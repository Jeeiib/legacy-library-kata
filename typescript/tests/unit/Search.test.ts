import { beforeEach, describe, expect, it } from 'vitest';
import { createServices, type Services } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { TestData } from '../TestData.js';

// Étape 2 · Rechercher un livre ou un utilisateur.
describe('recherche', () => {
  let services: Services;
  let data: ReturnType<typeof TestData.for>;

  beforeEach(() => {
    const database = seededDatabase();
    services = createServices({ database });
    data = TestData.for(database);
  });

  it('trouve un livre grâce à son ISBN', () => {
    // Arrange : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque

    // Act
    const book = services.bookService.findBook('123-456');

    // Assert
    expect(book).not.toBeNull();
    expect(book?.title).toBe('Clean Code');
  });

  it('ne trouve aucun livre pour un ISBN inconnu', () => {
    expect(services.bookService.findBook('000-000')).toBeNull();
  });

  it('trouve un utilisateur grâce à son nom', () => {
    const user = services.userService.findUser('Bob');

    expect(user?.name).toBe('Bob');
    expect(user?.type).toBe('TEACHER');
  });

  it('ne trouve aucun utilisateur pour un nom inconnu', () => {
    expect(services.userService.findUser('Inconnu')).toBeNull();
  });

  it('trouve un livre ajouté par le test', () => {
    const added = data.addBook('111');

    expect(services.bookService.findBook('111')).toBe(added);
  });
});
