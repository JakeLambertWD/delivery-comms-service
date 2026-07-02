import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { User } from '../types/user';

// this is a service
@Injectable()
export class DataService {
  // state
  private users: User[] = [];

  constructor() {
    this.loadData();
  }

  // load data from a JSON file and store in the state
  private loadData(): void {
    const dataPath = path.join(process.cwd(), 'data.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    this.users = JSON.parse(rawData);
  }

  // query method to get a user by id
  getUserById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  // query method to get all users
  getAllUsers(): User[] {
    return this.users;
  }
}
