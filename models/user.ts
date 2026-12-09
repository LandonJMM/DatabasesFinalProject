import { Table } from "./table";
import './schema'
import { usersTable } from "./schema";
import { NoInstanceError } from '../defs';
import {compare} from 'bcrypt';


export class User {
    public static async login(
        email: string,
        password: string
    ): Promise<boolean> {
        // check if the user exists
        const results = await Table.getConditional(
            email,
            usersTable.email,
            usersTable
        );

        if (results.length != 1) {
            // no matching user
            return false;
        }

        // check agaisnt the saved password hash
        const validPassword = await compare(password, results[0].password_hash);
        if (validPassword) {
            // the user has a valid email + password pair
            return true;
        }

        //user does not have a vaild password
        return false;
    }

    public static async getId(email: string): Promise<number> {
        return (await Table.getConditional(
            email,
            usersTable.email,
            usersTable
        ))[0].user_id;
    }

    public static async getUserType(id: number): Promise<number> {
        return (await Table.getConditional(
            id,
            usersTable.user_id,
            usersTable
        ))[0].user_type;
    }
    
}