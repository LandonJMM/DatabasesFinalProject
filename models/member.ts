import { membersTable } from "./schema";
import { Table } from "./table";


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
    public static async register() {
        // TODO
        // adds a new user to the DB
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