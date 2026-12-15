<?php

namespace LegacyLibrary;

class DatabaseHelper
{
    /** @var Book[] */
    public static array $books = [];
    /** @var User[] */
    public static array $users = [];
    /** @var Loan[] */
    public static array $loans = [];

    private static bool $seeded = false;

    // Remet la « base de données » dans son état de départ (utilisé par les tests)
    public static function reset(): void
    {
        self::$books = [];
        self::$users = [];
        self::$loans = [];
        self::seed();
    }

    // Remplit la base la première fois qu'on s'en sert
    public static function init(): void
    {
        if (!self::$seeded) {
            self::reset();
        }
    }

    private static function seed(): void
    {
        self::$seeded = true;

        $alice = new User();
        $alice->name = 'Alice';
        $alice->type = 'STUDENT';
        self::$users[] = $alice;

        $bob = new User();
        $bob->name = 'Bob';
        $bob->type = 'TEACHER';
        self::$users[] = $bob;

        $b1 = new Book();
        $b1->title = 'Clean Code';
        $b1->author = 'Robert C. Martin';
        $b1->isbn = '123-456';
        self::$books[] = $b1;

        $eb = new EBook();
        $eb->title = 'Effective Java';
        $eb->author = 'Joshua Bloch';
        $eb->isbn = '999-888';
        $eb->format = 'PDF';
        self::$books[] = $eb;
    }
}
