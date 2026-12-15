//! Étape 4 · Le nombre maximum d'emprunts selon le type d'utilisateur.

use super::test_data;
use crate::{DatabaseHelper, LibraryManager};

#[test]
fn un_etudiant_peut_emprunter_3_livres() {
    // La « base de données » est partagée par tous les tests (variable globale) :
    // on la remet dans son état de départ au début de chaque test.
    DatabaseHelper::reset();
    let manager = LibraryManager::new();

    // Arrange : Alice est étudiante ; on ajoute 3 livres à la bibliothèque
    test_data::add_book("111");
    test_data::add_book("222");
    test_data::add_book("333");

    // Act
    manager.create_loan("111", "Alice").unwrap();
    manager.create_loan("222", "Alice").unwrap();
    manager.create_loan("333", "Alice").unwrap();

    // Assert
    assert_eq!(manager.list_loans_for("Alice").unwrap().len(), 3);
}

#[test]
#[ignore = "à écrire"]
fn un_etudiant_ne_peut_pas_emprunter_un_4e_livre() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn un_enseignant_peut_emprunter_5_livres() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn un_enseignant_ne_peut_pas_emprunter_un_6e_livre() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn un_invite_ne_peut_emprunter_qu_un_seul_livre() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn un_bibliothecaire_ne_peut_pas_emprunter_un_11e_livre() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn un_emprunt_refuse_laisse_le_livre_disponible() {
    // À vous de jouer !
    todo!("test à écrire");
}
