// Règle d'emprunt propre à un type d'utilisateur (Strategy).
export interface LoanPolicy {
  readonly userType: string;
  readonly maxLoans: number;
  readonly refusalMessage: string;
}

// Un type d'utilisateur sans politique enregistrée n'a pas de limite.
export interface LoanPolicyRegistry {
  forUserType(userType: string): LoanPolicy | null;
}

export class InMemoryLoanPolicyRegistry implements LoanPolicyRegistry {
  private readonly byType = new Map<string, LoanPolicy>();

  constructor(policies: readonly LoanPolicy[]) {
    policies.forEach((policy) => this.byType.set(policy.userType, policy));
  }

  forUserType(userType: string): LoanPolicy | null {
    return this.byType.get(userType) ?? null;
  }
}
