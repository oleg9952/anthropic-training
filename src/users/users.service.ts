import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { User } from './user.interface';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  findAll(): User[] {
    return this.databaseService.readAll();
  }

  findOne(id: number): User | undefined {
    return this.findAll().find((user) => user.id === id);
  }

  findByAgeRange(minAge?: number, maxAge?: number): User[] {
    return this.findAll().filter((user) => {
      if (minAge !== undefined && user.age < minAge) return false;
      if (maxAge !== undefined && user.age > maxAge) return false;
      return true;
    });
  }

  create(user: Omit<User, 'id'>): User {
    const users = this.findAll();
    const nextId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser: User = { id: nextId, ...user };
    users.push(newUser);
    this.databaseService.writeAll(users);
    return newUser;
  }

  update(id: number, changes: Partial<User>): User | undefined {
    const users = this.findAll();
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return undefined;
    users[index] = { ...users[index], ...changes, id };
    this.databaseService.writeAll(users);
    return users[index];
  }

  remove(id: number): User | null {
    const deletedUser = this.findOne(id);
    const users = this.findAll().filter((u) => u.id !== id);

    this.databaseService.writeAll(users);

    return deletedUser || null;
  }
}
