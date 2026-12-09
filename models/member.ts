import { membersTable } from "./schema";
import { Table } from "./table";
import { usersTable } from "./schema";
import { hash } from "bcrypt";
import { MEMBER, SALT_ROUNDS } from "../app/defs";

export class Member {
    public static async isMember(id: number): Promise<boolean> {
        const results = await Table.getConditional(id, membersTable.member_id, membersTable);
        if (results.length == 1) {
            return true;
        }else {
            return false;
        }
    }
    
    // ----- user regristraition
    public static async register(
        first_name: string,
        last_name: string,
        email: string,
        password: string,
        birthdate: string,
        gender: string
    ) {
        const password_hash = await hash(password, SALT_ROUNDS);
        const userInsert: typeof usersTable.$inferInsert = {
            first_name: first_name,
            last_name: last_name,
            email: email,
            password_hash: password_hash,
            user_type: MEMBER,
            birthdate: birthdate,
            gender: gender
        };
        await Table.add(userInsert, usersTable);

        const memberInsert: typeof membersTable.$inferInsert = {
            member_id: (await Table.getConditional(
                email,
                usersTable.email,
                usersTable
            ))[0].user_id
        };
        await Table.add(memberInsert, membersTable);
    }

    // ------ profile management
    // - update personal details
    // - update fitness goals
    // - input new health metrics (come back to what this means)

    // updates the user info in with the provided data
    public static async updatePersonalInfo() {

    }

    // update fitness goals()
    public static async updateFitnessGoals() {

    }

    //----- health history
    public static async logHealth() {

    }


    // ------ dash board
    // - health stats
    // - active goals
    // - past class count
    // - upcoming sessions
}