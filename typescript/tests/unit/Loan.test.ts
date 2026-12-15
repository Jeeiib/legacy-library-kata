import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';

// Étape 3 · Emprunter un livre avec createLoan.
describe('LibraryManager · emprunter un livre', () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('un étudiant emprunte un livre disponible', () => {
    // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

    // Act
    const loan = manager.createLoan('123-456', 'Alice');

    // Assert
    expect(loan).not.toBeNull();
    expect(loan?.book.isbn).toBe('123-456');
    expect(loan?.user.name).toBe('Alice');
  });

  it.todo("le livre emprunté n'est plus disponible");

  it.todo("l'emprunt apparaît dans la liste des emprunts de l'utilisateur");

  it.todo('la date de retour est dans 14 jours');

  it.todo("refuse d'emprunter un livre inconnu");

  it.todo('refuse un emprunt pour un utilisateur inconnu');

  it.todo("refuse d'emprunter un livre déjà emprunté");

  it.todo('refuse de prêter un livre numérique');
});
