package com.legacylibrary;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.fail;

/**
 * Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.
 */
class LoanLimitsTest {

    private final LibraryManager manager = new LibraryManager();

    @BeforeEach
    void resetDatabase() {
        // La « base de données » est partagée par tous les tests (listes statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper.reset();
    }

    @Test
    @DisplayName("un étudiant peut emprunter 3 livres")
    void aStudentCanBorrowThreeBooks() {
        // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
        TestData.addBook("111");
        TestData.addBook("222");
        TestData.addBook("333");

        // Act
        manager.createLoan("111", "Alice");
        manager.createLoan("222", "Alice");
        manager.createLoan("333", "Alice");

        // Assert
        assertEquals(3, manager.listLoansFor("Alice").size());
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("un étudiant ne peut pas emprunter un 4e livre")
    void aStudentCannotBorrowAFourthBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("un enseignant peut emprunter 5 livres")
    void aTeacherCanBorrowFiveBooks() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("un enseignant ne peut pas emprunter un 6e livre")
    void aTeacherCannotBorrowASixthBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("un invité ne peut emprunter qu'un seul livre")
    void aGuestCanBorrowOnlyOneBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("un bibliothécaire ne peut pas emprunter un 11e livre")
    void aLibrarianCannotBorrowAnEleventhBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("un emprunt refusé laisse le livre disponible")
    void aRefusedLoanLeavesTheBookAvailable() {
        // À vous de jouer !
        fail("Test à écrire");
    }
}
