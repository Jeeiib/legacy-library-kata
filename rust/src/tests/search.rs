//! Étape 2 · Rechercher un livre ou un utilisateur.

#[allow(unused_imports)]
use super::test_data;
use crate::{DatabaseHelper, LibraryManager};

#[test]
fn trouve_un_livre_grace_a_son_isbn() {
    // La « base de données » est partagée par tous les tests (variable globale) :
    // on la remet dans son état de départ au début de chaque test.
    DatabaseHelper::reset();
    let manager = LibraryManager::new();

    // Act : au démarrage, « Clean Code » (ISBN 123-456) est dans la bibliothèque
    let book = manager.find_book("123-456");

    // Assert
    assert!(book.is_some());
    assert_eq!(book.unwrap().title, "Clean Code");
}

#[test]
#[ignore = "à écrire"]
fn ne_trouve_aucun_livre_pour_un_isbn_inconnu() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn trouve_un_utilisateur_grace_a_son_nom() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn ne_trouve_aucun_utilisateur_pour_un_nom_inconnu() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn trouve_un_livre_ajoute_par_le_test() {
    // À vous de jouer !
    todo!("test à écrire");
}
