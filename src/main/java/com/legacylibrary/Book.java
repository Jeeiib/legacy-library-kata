package com.legacylibrary;


import java.util.ArrayList;

public class Book {
    public String title;
    public String author;
    public String isbn;
    public boolean isBorrowed;

    public void borrow(User user) {
        this.isBorrowed = true;
        if (user.loans == null) user.loans = new ArrayList<>();
        user.loans.add(new Loan(this, user));
        if (user.type != null && user.type.equals("STUDENT") && user.loans.size() > 3) {
            throw new RuntimeException("Too many loans");
        }
    }
}
