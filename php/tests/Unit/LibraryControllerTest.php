<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests\Unit;

use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\LibraryController;
use PHPUnit\Framework\TestCase;

// Test d'origine du projet. Partie libre : que vérifie-t-il vraiment ?
class LibraryControllerTest extends TestCase
{
    protected function setUp(): void
    {
        DatabaseHelper::reset();
    }

    public function testCreateLoanAndList(): void
    {
        $controller = new LibraryController();

        $req = [];
        $req['isbn'] = '123-456';
        $req['userName'] = 'Alice';

        $loan = $controller->createLoan($req);
        // Weak assertion: just checks not null
        self::assertNotNull($loan);

        $loans = $controller->getUserLoans('Alice');
        self::assertTrue($loans != null && count($loans) >= 1);
    }
}
