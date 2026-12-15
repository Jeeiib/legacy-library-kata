<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Unit;

use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\LibraryManager;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestDox;
use PHPUnit\Framework\TestCase;

/**
 * Étape 5 · Réserver un livre avec reserve.
 */
final class ReservationTest extends TestCase
{
    private LibraryManager $manager;

    protected function setUp(): void
    {
        // La « base de données » est partagée par tous les tests (tableaux statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper::reset();
        $this->manager = new LibraryManager();
    }

    #[Test]
    #[TestDox("on peut réserver un livre emprunté par quelqu'un d'autre")]
    public function canReserveABookBorrowedBySomeoneElse(): void
    {
        // Arrange : Bob emprunte « Clean Code »
        $this->manager->createLoan('123-456', 'Bob');

        // Act : Alice le réserve
        $reserved = $this->manager->reserve('123-456', 'Alice');

        // Assert
        self::assertTrue($reserved);
    }

    #[Test]
    #[TestDox("on ne peut pas réserver un livre disponible")]
    public function cannotReserveAnAvailableBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("on ne peut pas réserver un livre inconnu")]
    public function cannotReserveAnUnknownBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("on ne peut pas réserver un livre qu'on a soi-même emprunté")]
    public function cannotReserveABookYouBorrowedYourself(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }
}
