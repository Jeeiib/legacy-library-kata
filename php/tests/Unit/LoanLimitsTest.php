<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Unit;

use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\LibraryManager;
use LegacyLibrary\Tests\TestData;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestDox;
use PHPUnit\Framework\TestCase;

/**
 * Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.
 */
final class LoanLimitsTest extends TestCase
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
    #[TestDox("un étudiant peut emprunter 3 livres")]
    public function aStudentCanBorrowThreeBooks(): void
    {
        // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
        TestData::addBook('111');
        TestData::addBook('222');
        TestData::addBook('333');

        // Act
        $this->manager->createLoan('111', 'Alice');
        $this->manager->createLoan('222', 'Alice');
        $this->manager->createLoan('333', 'Alice');

        // Assert
        self::assertCount(3, $this->manager->listLoansFor('Alice'));
    }

    #[Test]
    #[TestDox("un étudiant ne peut pas emprunter un 4e livre")]
    public function aStudentCannotBorrowAFourthBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("un enseignant peut emprunter 5 livres")]
    public function aTeacherCanBorrowFiveBooks(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("un enseignant ne peut pas emprunter un 6e livre")]
    public function aTeacherCannotBorrowASixthBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("un invité ne peut emprunter qu'un seul livre")]
    public function aGuestCanBorrowOnlyOneBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("un bibliothécaire ne peut pas emprunter un 11e livre")]
    public function aLibrarianCannotBorrowAnEleventhBook(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("un emprunt refusé laisse le livre disponible")]
    public function aRefusedLoanLeavesTheBookAvailable(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }
}
