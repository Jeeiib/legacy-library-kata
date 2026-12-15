import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { LibraryManager } from '../../src/LibraryManager.js';
import { TestData } from '../TestData.js';

// Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.
describe("LibraryManager · limites d'emprunt", () => {
  const manager = new LibraryManager();

  beforeEach(() => {
    // La « base de données » est partagée par tous les tests (tableaux statiques) :
    // on la remet dans son état de départ avant chaque test.
    DatabaseHelper.reset();
  });

  it('un étudiant peut emprunter 3 livres', () => {
    // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
    TestData.addBook('111');
    TestData.addBook('222');
    TestData.addBook('333');

    // Act
    manager.createLoan('111', 'Alice');
    manager.createLoan('222', 'Alice');
    manager.createLoan('333', 'Alice');

    // Assert
    expect(manager.listLoansFor('Alice')).toHaveLength(3);
  });

  it.todo('un étudiant ne peut pas emprunter un 4e livre');

  it.todo('un enseignant peut emprunter 5 livres');

  it.todo('un enseignant ne peut pas emprunter un 6e livre');

  it.todo("un invité ne peut emprunter qu'un seul livre");

  it.todo('un bibliothécaire ne peut pas emprunter un 11e livre');

  it.todo('un emprunt refusé laisse le livre disponible');
});
