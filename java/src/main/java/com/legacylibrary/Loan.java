package com.legacylibrary;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.time.LocalDate;

public class Loan {
    public Book book;
    @JsonIgnoreProperties("loans") // évite une boucle infinie en JSON : user -> loans -> user -> ...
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
