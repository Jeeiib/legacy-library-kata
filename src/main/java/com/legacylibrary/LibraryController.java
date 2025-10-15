package com.legacylibrary;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class LibraryController {
    private LibraryManager manager = new LibraryManager();

    @PostMapping("/loans")
    public Loan createLoan(@RequestBody Map<String, String> request) {
        return manager.createLoan(
                request.get("isbn"),
                request.get("userName")
        );
    }

    @GetMapping("/users/{name}/loans")
    public List<Loan> getUserLoans(@PathVariable String name) {
        // Exposes internal structure and uses static state directly
        User user = LibraryManager.users.stream()
                .filter(u -> u.name != null && u.name.equals(name))
                .findFirst()
                .orElse(null);
        return user != null ? user.loans : null;
    }

    @GetMapping("/books")
    public List<Book> getBooks() { return LibraryManager.books; }

    @GetMapping("/users")
    public List<User> getUsers() { return LibraryManager.users; }
}
