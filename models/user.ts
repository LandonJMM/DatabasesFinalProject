import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm'
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

import { usersTable } from './schema';

import { Table } from './table';

import { hash } from '../defs.ts';

// node authentication is not done here ( it will be done as close to the user interaction as posible )
class User extends Table<typeof usersTable> {
    protected user: any[]; // TODO: check if any is proper
    
    
    constructor() { // note that this does not make the data in user
        super(usersTable); // TODO: is this the best method?

        this.user = []; // makes empty data (data will fill out when login)
    }

    protected async login(username: string, password: string): Promise<boolean> { // TODO: is boolean the best?
        
        return false; // TODO
    }
    
    // TODO: update data

}