import { Injectable } from '@nestjs/common';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { User } from '../users/user.interface';

const DB_PATH = join(process.cwd(), 'src', 'database', 'users.json');

const DEFAULT_USERS: User[] = [
  { id: 1, name: 'Ada Lovelace', age: 36, email: 'ada@example.com' },
  { id: 2, name: 'Alan Turing', age: 41, email: 'alan@example.com' },
];

@Injectable()
export class DatabaseService {
  constructor() {
    if (!existsSync(DB_PATH)) {
      this.writeAll(DEFAULT_USERS);
    }
  }

  readAll(): User[] {
    const raw = readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw) as User[];
  }

  writeAll(users: User[]): void {
    writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
  }
}
