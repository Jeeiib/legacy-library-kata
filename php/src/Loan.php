<?php

namespace LegacyLibrary;

use DateTimeImmutable;
use JsonSerializable;

class Loan implements JsonSerializable
{
    public Book $book;
    public User $user;
    public DateTimeImmutable $loanDate;
    public DateTimeImmutable $dueDate;

    public function __construct(Book $book, User $user)
    {
        $this->book = $book;
        $this->user = $user;
        $this->loanDate = new DateTimeImmutable('today');
        $this->dueDate = (new DateTimeImmutable('today'))->modify('+14 days');
    }

    // évite une boucle infinie en JSON : user -> loans -> user -> ...
    public function jsonSerialize(): array
    {
        return [
            'book' => $this->book,
            'user' => ['name' => $this->user->name, 'type' => $this->user->type, 'notes' => $this->user->notes],
            'loanDate' => $this->loanDate->format('Y-m-d'),
            'dueDate' => $this->dueDate->format('Y-m-d'),
        ];
    }
}
