package com.legacylibrary;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.fail;

/**
 * Étape 1 · Échauffement : les calculs de LibraryManager.
 * Des fonctions simples : on leur donne des nombres, elles renvoient un résultat.
 */
class CalculationTest {

    private final LibraryManager manager = new LibraryManager();

    @Test
    @DisplayName("additionne deux nombres")
    void addsTwoNumbers() {
        // Arrange
        int a = 2;
        int b = 3;

        // Act
        int result = manager.add(a, b);

        // Assert
        assertEquals(5, result);
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("soustrait deux nombres")
    void subtractsTwoNumbers() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("multiplie deux nombres")
    void multipliesTwoNumbers() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("divise deux nombres entiers, sans garder les décimales (7 / 2 = 3)")
    void dividesTwoNumbers() {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("refuse une division par zéro")
    void rejectsADivisionByZero() {
        // À vous de jouer !
        fail("Test à écrire");
    }
}
