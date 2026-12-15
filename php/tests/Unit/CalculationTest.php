<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Unit;

use LegacyLibrary\LibraryManager;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestDox;
use PHPUnit\Framework\TestCase;

/**
 * Étape 1 · Échauffement : les calculs de LibraryManager.
 * Des fonctions simples : on leur donne des nombres, elles renvoient un résultat.
 */
final class CalculationTest extends TestCase
{
    private LibraryManager $manager;

    protected function setUp(): void
    {
        $this->manager = new LibraryManager();
    }

    #[Test]
    #[TestDox("additionne deux nombres")]
    public function addsTwoNumbers(): void
    {
        // Arrange
        $a = 2;
        $b = 3;

        // Act
        $result = $this->manager->add($a, $b);

        // Assert
        self::assertSame(5, $result);
    }

    #[Test]
    #[TestDox("soustrait deux nombres")]
    public function subtractsTwoNumbers(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("multiplie deux nombres")]
    public function multipliesTwoNumbers(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("divise deux nombres entiers, sans garder les décimales (7 / 2 = 3)")]
    public function dividesTwoNumbers(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("refuse une division par zéro")]
    public function rejectsADivisionByZero(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }
}
