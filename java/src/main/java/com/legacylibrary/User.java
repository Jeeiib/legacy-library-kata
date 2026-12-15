package com.legacylibrary;

import java.util.ArrayList;
import java.util.List;

public class User {
    public String name;
    public String type; // STUDENT, TEACHER, LIBRARIAN, etc.
    public List<Loan> loans = new ArrayList<>();

    public String notes;
}
