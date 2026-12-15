<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Integration;

use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\LibraryController;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestDox;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ServerRequestInterface;
use Slim\App;
use Slim\Psr7\Factory\ServerRequestFactory;
use Slim\Psr7\Factory\StreamFactory;

/**
 * Étape 6 · Test d'intégration : on appelle la vraie API HTTP (controller + manager + données),
 * sans démarrer de serveur ni de navigateur : la requête est donnée directement à l'application Slim.
 */
final class LibraryApiTest extends TestCase
{
    private App $app;

    protected function setUp(): void
    {
        // La « base de données » est partagée par tous les tests (tableaux statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper::reset();
        $this->app = LibraryController::createApp();
    }

    #[Test]
    #[TestDox("GET /books renvoie la liste des livres")]
    public function listsTheBooks(): void
    {
        $response = $this->app->handle($this->request('GET', '/books'));

        self::assertSame(200, $response->getStatusCode());
        $books = json_decode((string) $response->getBody(), true);
        self::assertCount(2, $books);
        self::assertSame('Clean Code', $books[0]['title']);
    }

    #[Test]
    #[TestDox("POST /loans crée un emprunt")]
    public function createsALoan(): void
    {
        $response = $this->app->handle($this->request('POST', '/loans', ['isbn' => '123-456', 'userName' => 'Alice']));

        self::assertSame(200, $response->getStatusCode());
        $loan = json_decode((string) $response->getBody(), true);
        self::assertSame('123-456', $loan['book']['isbn']);
        self::assertSame('Alice', $loan['user']['name']);
    }

    /** Construit une requête HTTP, avec un corps JSON si besoin. */
    private function request(string $method, string $uri, ?array $json = null): ServerRequestInterface
    {
        $request = (new ServerRequestFactory())->createServerRequest($method, $uri);
        if ($json !== null) {
            $request = $request
                ->withHeader('Content-Type', 'application/json')
                ->withBody((new StreamFactory())->createStream(json_encode($json)));
        }
        return $request;
    }

    #[Test]
    #[TestDox("GET /users/{name}/loans renvoie les emprunts de l'utilisateur")]
    public function listsTheLoansOfAUser(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("GET /users/{name}/loans renvoie une liste vide pour un utilisateur sans emprunt")]
    public function listsNoLoansForAUserWithoutLoans(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }

    #[Test]
    #[TestDox("GET /users/{name}/loans répond 404 pour un utilisateur inconnu")]
    public function answers404ForAnUnknownUser(): void
    {
        // À vous de jouer !
        $this->markTestIncomplete('Test à écrire');
    }
}
