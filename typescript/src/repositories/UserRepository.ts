import type { InMemoryDatabase } from '../InMemoryDatabase.js';
import type { User } from '../User.js';

export interface UserRepository {
  findByName(name: string): User | null;
  findAll(): readonly User[];
  add(user: User): void;
}

export class InMemoryUserRepository implements UserRepository {
  private readonly users: User[];

  constructor(database: InMemoryDatabase) {
    this.users = database.users;
  }

  findByName(name: string): User | null {
    return this.users.find((user) => user.name === name) ?? null;
  }

  findAll(): readonly User[] { return this.users; }

  add(user: User): void { this.users.push(user); }
}
