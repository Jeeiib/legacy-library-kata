package com.legacylibrary;

import java.time.LocalDate;

public class Loan {
    public Book book;
    public User user;
    public LocalDate loanDate;
    public LocalDate dueDate;

    public Loan(Book book, User user) {
        this.book = book;
        this.user = user;
        this.loanDate = LocalDate.now();
        this.dueDate = LocalDate.now().plusDays(14);
    }
}
