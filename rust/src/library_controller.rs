use std::collections::HashMap;
use std::sync::Arc;

use axum::extract::{Path, State};
use axum::http::StatusCode;
use axum::response::{IntoResponse, Response};
use axum::routing::{get, post};
use axum::{Json, Router};

use crate::{Book, DatabaseHelper, LibraryManager, Loan, User};

#[derive(Debug, Default)]
pub struct LibraryController {
    manager: LibraryManager,
}

impl LibraryController {
    pub fn new() -> LibraryController {
        LibraryController {
            manager: LibraryManager::new(),
        }
    }

    // POST /loans
    pub fn create_loan(&self, request: &HashMap<String, String>) -> Result<Option<Loan>, String> {
        self.manager.create_loan(
            request.get("isbn").map(String::as_str).unwrap_or(""),
            request.get("userName").map(String::as_str).unwrap_or(""),
        )
    }

    // GET /users/{name}/loans
    pub fn get_user_loans(&self, name: &str) -> Option<Vec<Loan>> {
        // Exposes internal structure and uses static state directly
        let db = DatabaseHelper::database();
        let user = db.users.iter().find(|u| !u.name.is_empty() && u.name == name);
        user.map(|u| u.loans.clone())
    }

    // GET /books
    pub fn get_books(&self) -> Vec<Book> { DatabaseHelper::database().books.clone() }

    // GET /users
    pub fn get_users(&self) -> Vec<User> { DatabaseHelper::database().users.clone() }
}

pub fn create_app() -> Router {
    let controller = Arc::new(LibraryController::new());
    Router::new()
        .route("/loans", post(create_loan))
        .route("/users/{name}/loans", get(get_user_loans))
        .route("/books", get(get_books))
        .route("/users", get(get_users))
        .with_state(controller)
}

async fn create_loan(
    State(controller): State<Arc<LibraryController>>,
    Json(request): Json<HashMap<String, String>>,
) -> Response {
    match controller.create_loan(&request) {
        Ok(loan) => Json(loan).into_response(),
        Err(message) => (StatusCode::INTERNAL_SERVER_ERROR, message).into_response(),
    }
}

async fn get_user_loans(State(controller): State<Arc<LibraryController>>, Path(name): Path<String>) -> Response {
    Json(controller.get_user_loans(&name)).into_response()
}

async fn get_books(State(controller): State<Arc<LibraryController>>) -> Response {
    Json(controller.get_books()).into_response()
}

async fn get_users(State(controller): State<Arc<LibraryController>>) -> Response {
    Json(controller.get_users()).into_response()
}
