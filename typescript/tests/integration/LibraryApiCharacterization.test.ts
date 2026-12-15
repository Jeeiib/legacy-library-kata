import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { createApp } from '../../src/LibraryController.js';
import { TestData } from '../TestData.js';

// Partie 1B · Caractérisation de l'API : ce qu'elle répond AUJOURD'HUI.
describe('API de la bibliothèque · caractérisation', () => {
  const app = createApp();

  beforeEach(() => {
    DatabaseHelper.reset();
  });

  // BUG ? un livre inconnu devrait donner un 404, pas un succès vide.
  it('POST /loans avec un livre inconnu répond 200 et un corps null', async () => {
    const response = await request(app).post('/loans').send({ isbn: '000-000', userName: 'Alice' });

    expect(response.status).toBe(200);
    expect(response.body).toBeNull();
  });

  // BUG ? une règle métier refusée sort en erreur serveur au lieu d'un 4xx explicite.
  it("POST /loans au-delà de la limite d'emprunt répond 500", async () => {
    TestData.addUser('Gaston', 'GUEST');
    TestData.addBook('111');
    await request(app).post('/loans').send({ isbn: '111', userName: 'Gaston' });

    const response = await request(app).post('/loans').send({ isbn: '123-456', userName: 'Gaston' });

    expect(response.status).toBe(500);
  });

  // BUG ? GET /users expose les objets internes : chaque utilisateur avec tous ses emprunts.
  it('GET /users expose les emprunts de chaque utilisateur', async () => {
    await request(app).post('/loans').send({ isbn: '123-456', userName: 'Alice' });

    const response = await request(app).get('/users');

    expect(response.status).toBe(200);
    expect(response.body[0].name).toBe('Alice');
    expect(response.body[0].loans[0].book.isbn).toBe('123-456');
  });
});
