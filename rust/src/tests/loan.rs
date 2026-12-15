//! Étape 3 · Emprunter un livre avec create_loan.
//!
//! `create_loan` renvoie :
//!  - `Ok(Some(emprunt))` quand l'emprunt est créé ;
//!  - `Ok(None)` quand il ne se passe rien (livre ou utilisateur introuvable, livre déjà emprunté) ;
//!  - `Err(message)` quand l'emprunt est refusé avec une erreur.

#[allow(unused_imports)]
use super::test_data;
use crate::{DatabaseHelper, LibraryManager};

#[test]
fn un_etudiant_emprunte_un_livre_disponible() {
    // La « base de données » est partagée par tous les tests (variable globale) :
    // on la remet dans son état de départ au début de chaque test.
    DatabaseHelper::reset();
    let manager = LibraryManager::new();

    // Act : au démarrage, Alice est étudiante et « Clean Code » (123-456) est disponible
    let result = manager.create_loan("123-456", "Alice");

    // Assert
    let loan = result.unwrap().unwrap();
    assert_eq!(loan.book.isbn, "123-456");
    assert_eq!(loan.user.name, "Alice");
}

#[test]
#[ignore = "à écrire"]
fn le_livre_emprunte_n_est_plus_disponible() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn l_emprunt_apparait_dans_la_liste_des_emprunts_de_l_utilisateur() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn la_date_de_retour_est_dans_14_jours() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn refuse_d_emprunter_un_livre_inconnu() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn refuse_un_emprunt_pour_un_utilisateur_inconnu() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn refuse_d_emprunter_un_livre_deja_emprunte() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn refuse_de_preter_un_livre_numerique() {
    // À vous de jouer !
    todo!("test à écrire");
}
