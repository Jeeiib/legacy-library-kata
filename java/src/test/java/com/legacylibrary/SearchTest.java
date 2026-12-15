package com.legacylibrary;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.fail;

/**
 * Étape 2 · Rechercher un livre ou un utilisateur.
 */
class SearchTest {

    private final LibraryManager manager = new LibraryManager();

    @BeforeEach
    void resetDatabase() {
        // La « base de données » est partagée par tous les tests (listes statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper.reset();
    }

    @Test
    @DisplayName("trouve un livre grâce à son ISBN")
    void findsABookByIsbn() {
        // Arrange : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque

        // Act
        Book book = manager.findBook("123-456");

        // Assert
        assertNotNull(book);
        assertEquals("Clean Code", book.title);
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("ne trouve aucun livre pour un ISBN inconnu")
    void findsNoBookForAnUnknownIsbn() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("trouve un utilisateur grâce à son nom")
    void findsAUserByName() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("ne trouve aucun utilisateur pour un nom inconnu")
    void findsNoUserForAnUnknownName() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("trouve un livre ajouté par le test")
    void findsABookAddedByTheTest() {
        // À vous de jouer !
        fail("Test à écrire");
    }
}
