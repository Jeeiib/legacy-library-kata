import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createServices } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import { createApp, LibraryController } from '../../src/LibraryController.js';
import { TestData } from '../TestData.js';

// Partie 1B · Caractérisation de l'API : ce qu'elle répond AUJOURD'HUI.
describe('API de la bibliothèque · caractérisation', () => {
  let app: ReturnType<typeof createApp>;
  let data: ReturnType<typeof TestData.for>;

  beforeEach(() => {
    const database = seededDatabase();
    app = createApp(new LibraryController(createServices({ database })));
    data = TestData.for(database);
  });

  it('POST /loans avec un livre inconnu répond 404', async () => {
    const response = await request(app).post('/loans').send({ isbn: '000-000', userName: 'Alice' });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Book 000-000 not found' });
  });

  it('POST /loans avec un utilisateur inconnu répond 404', async () => {
    const response = await request(app).post('/loans').send({ isbn: '123-456', userName: 'Inconnu' });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'User Inconnu not found' });
  });

  it('POST /loans sur un livre déjà emprunté répond 409', async () => {
    await request(app).post('/loans').send({ isbn: '123-456', userName: 'Bob' });

    const response = await request(app).post('/loans').send({ isbn: '123-456', userName: 'Alice' });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({ error: 'Book 123-456 is already borrowed' });
  });

  it("POST /loans au-delà de la limite d'emprunt répond 422 avec le motif", async () => {
    data.addUser('Gaston', 'GUEST');
    data.addBook('111');
    await request(app).post('/loans').send({ isbn: '111', userName: 'Gaston' });

    const response = await request(app).post('/loans').send({ isbn: '123-456', userName: 'Gaston' });

    expect(response.status).toBe(422);
    expect(response.body).toEqual({ error: 'Guests max 1 loan' });
  });

  it('POST /loans sur un livre numérique répond 422 avec le motif', async () => {
    const response = await request(app).post('/loans').send({ isbn: '999-888', userName: 'Alice' });

    expect(response.status).toBe(422);
    expect(response.body).toEqual({ error: 'Cannot borrow EBooks!' });
  });

  it("GET /users n'expose que le nom et le type, pas les emprunts", async () => {
    await request(app).post('/loans').send({ isbn: '123-456', userName: 'Alice' });

    const response = await request(app).get('/users');

    expect(response.status).toBe(200);
    expect(response.body[0]).toEqual({ name: 'Alice', type: 'STUDENT' });
  });
});
