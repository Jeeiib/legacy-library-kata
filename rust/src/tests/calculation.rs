//! Étape 1 · Échauffement : les calculs de LibraryManager.
//! Des fonctions simples : on leur donne des nombres, elles renvoient un résultat.

use crate::LibraryManager;

#[test]
fn additionne_deux_nombres() {
    // Arrange
    let manager = LibraryManager::new();

    // Act
    let result = manager.add(2, 3);

    // Assert
    assert_eq!(result, 5);
}

#[test]
#[ignore = "à écrire"]
fn soustrait_deux_nombres() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn multiplie_deux_nombres() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn divise_deux_nombres_entiers_sans_garder_les_decimales() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[test]
#[ignore = "à écrire"]
fn refuse_une_division_par_zero() {
    // À vous de jouer !
    todo!("test à écrire");
}
