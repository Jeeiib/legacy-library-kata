<?php

declare(strict_types=1);

namespace LegacyLibrary\Tests;

use LegacyLibrary\Book;
use LegacyLibrary\DatabaseHelper;
use LegacyLibrary\EBook;
use LegacyLibrary\User;

/**
 * Aide pour préparer les données d'un test (la partie « Arrange »).
 *
 * Au démarrage, la bibliothèque contient :
 *  - les utilisateurs Alice (STUDENT) et Bob (TEACHER) ;
 *  - le livre « Clean Code » (ISBN 123-456) et le livre numérique « Effective Java » (ISBN 999-888).
 */
final class TestData
{
    /** Ajoute un livre papier disponible à la bibliothèque. */
    public static function addBook(string $isbn): Book
    {
        $book = new Book();
        $book->title = 'Livre ' . $isbn;
        $book->author = 'Auteur inconnu';
        $book->isbn = $isbn;
        DatabaseHelper::$books[] = $book;
        return $book;
    }

    /** Ajoute un livre numérique à la bibliothèque. */
    public static function addEBook(string $isbn): EBook
    {
        $ebook = new EBook();
        $ebook->title = 'Livre numérique ' . $isbn;
        $ebook->author = 'Auteur inconnu';
        $ebook->isbn = $isbn;
        $ebook->format = 'EPUB';
        DatabaseHelper::$books[] = $ebook;
        return $ebook;
    }

    /** Ajoute un utilisateur. Types possibles : STUDENT, TEACHER, LIBRARIAN, GUEST. */
    public static function addUser(string $name, string $type): User
    {
        $user = new User();
        $user->name = $name;
        $user->type = $type;
        DatabaseHelper::$users[] = $user;
        return $user;
    }
}
