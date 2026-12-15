//! Étape 6 · Test d'intégration : on appelle la vraie API HTTP (controller + manager + données),
//! sans démarrer de serveur ni de navigateur : la requête est donnée directement à l'application.

use axum::body::Body;
use axum::http::{Request, StatusCode};
use http_body_util::BodyExt;
use legacy_library::{create_app, DatabaseHelper};
use serde_json::{json, Value};
use tower::ServiceExt;

/// Envoie une requête HTTP à l'application (avec un corps JSON si besoin)
/// et renvoie le code de statut et le corps de la réponse en JSON.
async fn send(method: &str, uri: &str, body: Option<Value>) -> (StatusCode, Value) {
    let request = match body {
        Some(json) => Request::builder()
            .method(method)
            .uri(uri)
            .header("content-type", "application/json")
            .body(Body::from(json.to_string()))
            .unwrap(),
        None => Request::builder().method(method).uri(uri).body(Body::empty()).unwrap(),
    };
    let response = create_app().oneshot(request).await.unwrap();
    let status = response.status();
    let bytes = response.into_body().collect().await.unwrap().to_bytes();
    let json = serde_json::from_slice(&bytes).unwrap_or(Value::Null);
    (status, json)
}

#[tokio::test]
async fn get_books_renvoie_la_liste_des_livres() {
    // La « base de données » est partagée par tous les tests (variable globale) :
    // on la remet dans son état de départ au début de chaque test.
    DatabaseHelper::reset();

    let (status, books) = send("GET", "/books", None).await;

    assert_eq!(status, StatusCode::OK);
    assert_eq!(books.as_array().unwrap().len(), 2);
    assert_eq!(books[0]["title"], "Clean Code");
}

#[tokio::test]
async fn post_loans_cree_un_emprunt() {
    DatabaseHelper::reset();

    let (status, loan) = send("POST", "/loans", Some(json!({ "isbn": "123-456", "userName": "Alice" }))).await;

    assert_eq!(status, StatusCode::OK);
    assert_eq!(loan["book"]["isbn"], "123-456");
    assert_eq!(loan["user"]["name"], "Alice");
}

#[tokio::test]
#[ignore = "à écrire"]
async fn get_user_loans_renvoie_les_emprunts_de_l_utilisateur() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[tokio::test]
#[ignore = "à écrire"]
async fn get_user_loans_renvoie_une_liste_vide_pour_un_utilisateur_sans_emprunt() {
    // À vous de jouer !
    todo!("test à écrire");
}

#[tokio::test]
#[ignore = "à écrire"]
async fn get_user_loans_repond_404_pour_un_utilisateur_inconnu() {
    // À vous de jouer !
    todo!("test à écrire");
}
