package com.legacylibrary;

public class EBook extends Book {
    public String format; // EPUB, PDF, etc.

    @Override
    public void borrow(User user) {
        throw new RuntimeException("Cannot borrow EBooks!");
    }
}
