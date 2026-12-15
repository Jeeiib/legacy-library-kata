import type { UserRepository } from '../repositories/UserRepository.js';
import type { User } from '../User.js';

export class UserService {
  constructor(private readonly users: UserRepository) {}

  findUser(name: string): User | null { return this.users.findByName(name); }

  listUsers(): readonly User[] { return this.users.findAll(); }
}
