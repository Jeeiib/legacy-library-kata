package com.legacylibrary;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.fail;

/**
 * Étape 3 · Emprunter un livre avec createLoan.
 */
class LoanTest {

    private final LibraryManager manager = new LibraryManager();

    @BeforeEach
    void resetDatabase() {
        // La « base de données » est partagée par tous les tests (listes statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper.reset();
    }

    @Test
    @DisplayName("un étudiant emprunte un livre disponible")
    void aStudentBorrowsAnAvailableBook() {
        // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

        // Act
        Loan loan = manager.createLoan("123-456", "Alice");

        // Assert
        assertNotNull(loan);
        assertEquals("123-456", loan.book.isbn);
        assertEquals("Alice", loan.user.name);
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("le livre emprunté n'est plus disponible")
    void theBorrowedBookIsNoLongerAvailable() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("l'emprunt apparaît dans la liste des emprunts de l'utilisateur")
    void theLoanAppearsInTheUserLoans() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("la date de retour est dans 14 jours")
    void theBookIsDueInFourteenDays() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("refuse d'emprunter un livre inconnu")
    void refusesAnUnknownBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("refuse un emprunt pour un utilisateur inconnu")
    void refusesAnUnknownUser() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("refuse d'emprunter un livre déjà emprunté")
    void refusesABookAlreadyBorrowed() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("refuse de prêter un livre numérique")
    void refusesToLendAnEBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }
}
