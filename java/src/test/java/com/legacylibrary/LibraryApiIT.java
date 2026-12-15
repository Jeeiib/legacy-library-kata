package com.legacylibrary;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.fail;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Étape 6 · Test d'intégration : on appelle la vraie API HTTP (controller + manager + données),
 * sans navigateur, grâce à MockMvc.
 */
@SpringBootTest        // démarre la vraie application Spring
@AutoConfigureMockMvc  // permet d'appeler l'API depuis le test
class LibraryApiIT {

    @Autowired
    private MockMvc mockMvc;

    @BeforeEach
    void resetDatabase() {
        // La « base de données » est partagée par tous les tests (listes statiques) :
        // on la remet dans son état de départ avant chaque test.
        DatabaseHelper.reset();
    }

    @Test
    @DisplayName("GET /books renvoie la liste des livres")
    void listsTheBooks() throws Exception {
        mockMvc.perform(get("/books"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].title").value("Clean Code"));
    }

    @Test
    @DisplayName("POST /loans crée un emprunt")
    void createsALoan() throws Exception {
        mockMvc.perform(post("/loans")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"isbn\": \"123-456\", \"userName\": \"Alice\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.book.isbn").value("123-456"))
                .andExpect(jsonPath("$.user.name").value("Alice"));
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("GET /users/{name}/loans renvoie les emprunts de l'utilisateur")
    void listsTheLoansOfAUser() throws Exception {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("GET /users/{name}/loans renvoie une liste vide pour un utilisateur sans emprunt")
    void listsNoLoansForAUserWithoutLoans() throws Exception {
        // À vous de jouer !
        fail("Test à écrire");
    }

    @Test
    @Disabled("À écrire")
    @DisplayName("GET /users/{name}/loans répond 404 pour un utilisateur inconnu")
    void answers404ForAnUnknownUser() throws Exception {
        // À vous de jouer !
        fail("Test à écrire");
    }
}
