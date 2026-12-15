<?php

namespace LegacyLibrary;

use RuntimeException;

class EBook extends Book
{
    public ?string $format = null; // EPUB, PDF, etc.

    public function borrow(User $user): void
    {
        throw new RuntimeException('Cannot borrow EBooks!');
    }
}
