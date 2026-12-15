import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createServices } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { createApp, LibraryController } from '../../src/LibraryController.js';

// Étape 6 · Test d'intégration : on appelle la vraie API HTTP (controller + manager + données),
// sans démarrer de serveur ni de navigateur, grâce à supertest.
describe('API de la bibliothèque', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    const database = seededDatabase();
    app = createApp(new LibraryController(createServices({ database })));
  });

  it('GET /books renvoie la liste des livres', async () => {
    const response = await request(app).get('/books');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0].title).toBe('Clean Code');
  });

  it('POST /loans crée un emprunt', async () => {
    const response = await request(app)
      .post('/loans')
      .send({ isbn: '123-456', userName: 'Alice' });

    expect(response.status).toBe(200);
    expect(response.body.book.isbn).toBe('123-456');
    expect(response.body.user.name).toBe('Alice');
  });

  it("GET /users/{name}/loans renvoie les emprunts de l'utilisateur", async () => {
    await request(app).post('/loans').send({ isbn: '123-456', userName: 'Alice' });

    const response = await request(app).get('/users/Alice/loans');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].book.isbn).toBe('123-456');
  });

  it('GET /users/{name}/loans renvoie une liste vide pour un utilisateur sans emprunt', async () => {
    const response = await request(app).get('/users/Bob/loans');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  it('GET /users/{name}/loans répond 404 pour un utilisateur inconnu', async () => {
    const response = await request(app).get('/users/Inconnu/loans');

    expect(response.status).toBe(404);
  });
});
