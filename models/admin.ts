import { Table } from "./table";
import { administratorsTable } from "./schema";
import { Session, Class } from "./room";


export class Admin {
    public static async isAdmin(id: number): Promise<boolean> {
        const results = await Table.getConditional(id, administratorsTable.admin_id, administratorsTable);
        if (results.length == 1) {
            return true;
        }else {
            return false;
        }
    }

    private static async bookRoom(
        adminId: number,
        roomNum: string,
        startTime: Date,
        endTime: Date,
        type: string
    ): Promise<boolean> {
        if (!Admin.isAdmin(adminId)) return false;

        if (type == "session") {
            return Admin.bookSessionRoom(roomNum, startTime, endTime);
        }else if (type == "class") {
            return Admin.bookClassRoom(roomNum, startTime, endTime);
        }

        return false;
    }

    private static async bookSessionRoom(
        roomNum: string,
        startTime: Date,
        endTime: Date
    ): Promise<boolean> {
        return Session.bookRoom(roomNum, startTime, endTime);
    }

    private static async bookClassRoom(
        roomNum: string,
        startTime: Date,
        endTime: Date,
    ): Promise<boolean> {
        return Class.bookRoom(roomNum, startTime, endTime);
    }
}