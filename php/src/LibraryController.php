<?php

namespace LegacyLibrary;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\App;
use Slim\Factory\AppFactory;

class LibraryController
{
    private LibraryManager $manager;

    public function __construct()
    {
        $this->manager = new LibraryManager();
    }

    // POST /loans
    public function createLoan(array $request): ?Loan
    {
        return $this->manager->createLoan(
            $request['isbn'] ?? null,
            $request['userName'] ?? null
        );
    }

    // GET /users/{name}/loans
    /** @return Loan[]|null */
    public function getUserLoans(string $name): ?array
    {
        // Exposes internal structure and uses static state directly
        $user = null;
        foreach (DatabaseHelper::$users as $u) {
            if ($u->name != null && $u->name == $name) {
                $user = $u;
                break;
            }
        }
        return $user != null ? $user->loans : null;
    }

    // GET /books
    /** @return Book[] */
    public function getBooks(): array { return DatabaseHelper::$books; }

    // GET /users
    /** @return User[] */
    public function getUsers(): array { return DatabaseHelper::$users; }

    public static function createApp(): App
    {
        $app = AppFactory::create();
        $app->addBodyParsingMiddleware();
        $app->addRoutingMiddleware();
        $app->addErrorMiddleware(false, false, false);

        $controller = new LibraryController();
        $json = function (Response $response, mixed $data): Response {
            $response->getBody()->write(json_encode($data));
            return $response->withHeader('Content-Type', 'application/json');
        };

        $app->post('/loans', function (Request $request, Response $response) use ($controller, $json) {
            return $json($response, $controller->createLoan((array) $request->getParsedBody()));
        });
        $app->get('/users/{name}/loans', function (Request $request, Response $response, array $args) use ($controller, $json) {
            return $json($response, $controller->getUserLoans($args['name']));
        });
        $app->get('/books', function (Request $request, Response $response) use ($controller, $json) {
            return $json($response, $controller->getBooks());
        });
        $app->get('/users', function (Request $request, Response $response) use ($controller, $json) {
            return $json($response, $controller->getUsers());
        });

        return $app;
    }
}
