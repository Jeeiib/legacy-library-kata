//! Étape 5 · Réserver un livre avec reserve.

use crate::{DatabaseHelper, LibraryManager};

#[test]
fn on_peut_reserver_un_livre_emprunte_par_quelqu_un_d_autre() {
    // La « base de données » est partagée par tous les tests (variable globale) :
    // on la remet dans son état de départ au début de chaque test.
    DatabaseHelper::reset();
    let manager = LibraryManager::new();

    // Arrange : Bob emprunte « Clean Code »
    manager.create_loan("123-456", "Bob").unwrap();

    // Act : Alice le réserve
    let reserved = manager.reserve("123-456", "Alice");

    // Assert
    assert!(reserved);
}

#[test]
#[ignore = "à écrire"]
fn on_ne_peut_pas_reserver_un_livre_disponible() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn on_ne_peut_pas_reserver_un_livre_inconnu() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn on_ne_peut_pas_reserver_un_livre_qu_on_a_soi_meme_emprunte() {
    // À vous de jouer !
    todo!("test à écrire");
}
