<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Unit;

use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\LibraryManager;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestDox;
use PHPUnit\Framework\TestCase;

/**
 * Étape 3 · Emprunter un livre avec createLoan.
 */
final class LoanTest extends TestCase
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
    #[TestDox("un étudiant emprunte un livre disponible")]
    public function aStudentBorrowsAnAvailableBook(): void
    {
        // Arrange : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible

        // Act
        $loan = $this->manager->createLoan('123-456', 'Alice');

        // Assert
        self::assertNotNull($loan);
        self::assertSame('123-456', $loan->book->isbn);
        self::assertSame('Alice', $loan->user->name);
    }

    #[Test]
    #[TestDox("le livre emprunté n'est plus disponible")]
    public function theBorrowedBookIsNoLongerAvailable(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("l'emprunt apparaît dans la liste des emprunts de l'utilisateur")]
    public function theLoanAppearsInTheUserLoans(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("la date de retour est dans 14 jours")]
    public function theBookIsDueInFourteenDays(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("refuse d'emprunter un livre inconnu")]
    public function refusesAnUnknownBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("refuse un emprunt pour un utilisateur inconnu")]
    public function refusesAnUnknownUser(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("refuse d'emprunter un livre déjà emprunté")]
    public function refusesABookAlreadyBorrowed(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("refuse de prêter un livre numérique")]
    public function refusesToLendAnEBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }
}
