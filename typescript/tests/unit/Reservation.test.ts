import { beforeEach, describe, expect, it } from 'vitest';
import { createServices, type Services } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';

// Étape 5 · Réserver un livre avec reserve.
describe('réservations', () => {
  let services: Services;

  beforeEach(() => {
    const database = seededDatabase();
    services = createServices({ database });
  });

  it("on peut réserver un livre emprunté par quelqu'un d'autre", () => {
    // Arrange : Bob emprunte « Clean Code »
    services.loanService.createLoan('123-456', 'Bob');

    // Act : Alice le réserve
    const reserved = services.reservationService.reserve('123-456', 'Alice');

    // Assert
    expect(reserved).toBe(true);
  });

  it('on ne peut pas réserver un livre disponible', () => {
    expect(services.reservationService.reserve('123-456', 'Alice')).toBe(false);
  });

  it('on ne peut pas réserver un livre inconnu', () => {
    expect(services.reservationService.reserve('000-000', 'Alice')).toBe(false);
  });

  it("on ne peut pas réserver un livre qu'on a soi-même emprunté", () => {
    services.loanService.createLoan('123-456', 'Alice');

    expect(services.reservationService.reserve('123-456', 'Alice')).toBe(false);
  });
});
