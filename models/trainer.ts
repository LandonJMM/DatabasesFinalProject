import { promises } from "node:dns";
import { Table } from "./table";
import { classTable, sessionTable, trainersTable } from "./schema";
import { unionAll } from "drizzle-orm/gel-core";

export class Trainer {
    public static async isTrainer(id: number): Promise<boolean> {
        const results = await Table.getConditional(id, trainersTable.trainer_id, trainersTable);
        if (results.length == 1) {
            return true;
        }else {
            return false;
        }
    }

    public static async viewSchedule(id: number): Promise<any[]> {
        const sessions = await this.getSessions(id);
        const classes = await this.getClasses(id);

        var combined: any[] = [];
        sessions.forEach((item: any) => {
            combined.push({
                type: "Session",
                room_number: item.room_number,
                start_time: item.start_time,
                end_time: item.end_time
            })
        })

        classes.forEach((item: any) => {
            combined.push({
                type: "Class",
                room_number: item.room_number,
                start_time: item.start_time,
                end_time: item.end_time
            })
        })

        return combined;
    }

    private static async getSessions(id: number): Promise<any[]> {
        return Table.getConditional(
            id,
            sessionTable.trainer_id,
            sessionTable
        )
    }

    private static async getClasses(id: number): Promise<any[]> {
        return Table.getConditional(
            id,
            classTable.trainer_id,
            classTable
        )
    }

    public static async viewMember(
        trinerId: number,
        fName: string,
        lName: string
    ): Promise<any[]> {
        // TODO: make sure they can't look at members that they are not assigned to
        return []; // TODO
    }
}