<?php

namespace LegacyLibrary;

use RuntimeException;

class Book
{
    public ?string $title = null;
    public ?string $author = null;
    public ?string $isbn = null;
    public bool $isBorrowed = false;

    public function borrow(User $user): void
    {
        $this->isBorrowed = true;
        if ($user->loans == null) $user->loans = [];
        $user->loans[] = new Loan($this, $user);
        if ($user->type != null && $user->type == 'STUDENT' && count($user->loans) > 3) {
            throw new RuntimeException('Too many loans');
        }
    }
}
