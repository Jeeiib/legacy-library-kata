<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Unit;

use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\LibraryManager;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestDox;
use PHPUnit\Framework\TestCase;

/**
 * Étape 2 · Rechercher un livre ou un utilisateur.
 */
final class SearchTest extends TestCase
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
    #[TestDox("trouve un livre grâce à son ISBN")]
    public function findsABookByIsbn(): void
    {
        // Arrange : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque

        // Act
        $book = $this->manager->findBook('123-456');

        // Assert
        self::assertNotNull($book);
        self::assertSame('Clean Code', $book->title);
    }

    #[Test]
    #[TestDox("ne trouve aucun livre pour un ISBN inconnu")]
    public function findsNoBookForAnUnknownIsbn(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("trouve un utilisateur grâce à son nom")]
    public function findsAUserByName(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("ne trouve aucun utilisateur pour un nom inconnu")]
    public function findsNoUserForAnUnknownName(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("trouve un livre ajouté par le test")]
    public function findsABookAddedByTheTest(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }
}
