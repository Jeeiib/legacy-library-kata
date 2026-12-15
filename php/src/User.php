<?php

namespace LegacyLibrary;

class User
{
    public ?string $name = null;
    public ?string $type = null; // STUDENT, TEACHER, LIBRARIAN, etc.
    /** @var Loan[] */
    public array $loans = [];

    public ?string $notes = null;
}
