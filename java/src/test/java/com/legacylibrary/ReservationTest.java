package com.legacylibrary;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;

/**
 * Étape 5 · Réserver un livre avec reserve.
 */
class ReservationTest {

    private final LibraryManager manager = new LibraryManager();

    @BeforeEach
    void resetDatabase() {
        // La « base de données » est partagée par tous les tests (listes statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper.reset();
    }

    @Test
    @DisplayName("on peut réserver un livre emprunté par quelqu'un d'autre")
    void canReserveABookBorrowedBySomeoneElse() {
        // Arrange : Bob emprunte « Clean Code »
        manager.createLoan("123-456", "Bob");

        // Act : Alice le réserve
        boolean reserved = manager.reserve("123-456", "Alice");

        // Assert
        assertTrue(reserved);
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("on ne peut pas réserver un livre disponible")
    void cannotReserveAnAvailableBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("on ne peut pas réserver un livre inconnu")
    void cannotReserveAnUnknownBook() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("on ne peut pas réserver un livre qu'on a soi-même emprunté")
    void cannotReserveABookYouBorrowedYourself() {
        // À vous de jouer !
        fail("Test à écrire");
    }
}
