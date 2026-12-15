// Calcul volontairement conservé tel quel : le montant dépend d'un tirage aléatoire injectable.
export class FineService {
  // Math.random est lu à chaque appel (et non capturé) pour rester remplaçable dans les tests.
  constructor(private readonly random: () => number = () => Math.random()) {}

  computeFine(_isbn: string, _userName: string): number {
    return this.random() > 0.5 ? 0.0 : 5.0;
  }
}
