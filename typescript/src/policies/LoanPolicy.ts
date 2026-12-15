import type { UserType } from '../User.js';
// Règle d'emprunt propre à un type d'utilisateur (Strategy).
export interface LoanPolicy {
  readonly userType: UserType;
  readonly maxLoans: number;
  readonly refusalMessage: string;
}

// Un type d'utilisateur sans politique enregistrée n'a pas de limite.
export interface LoanPolicyRegistry {
  forUserType(userType: UserType): LoanPolicy | null;
}

export class InMemoryLoanPolicyRegistry implements LoanPolicyRegistry {
  private readonly byType = new Map<UserType, LoanPolicy>();

  constructor(policies: readonly LoanPolicy[]) {
    policies.forEach((policy) => this.byType.set(policy.userType, policy));
  }

  forUserType(userType: UserType): LoanPolicy | null {
    return this.byType.get(userType) ?? null;
  }
}
