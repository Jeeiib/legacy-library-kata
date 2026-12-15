#[tokio::main]
async fn main() {
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await.unwrap();
    println!("Legacy Library démarrée sur http://localhost:8080");
    axum::serve(listener, legacy_library::create_app()).await.unwrap();
}
