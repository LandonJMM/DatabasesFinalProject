import { timestamp } from "drizzle-orm/gel-core";
import { Table } from "./table";
import { classTable, sessionTable } from "./schema";



export class Room {
    public static async isAvaliable(
        roomNum: string,
        startTime: Date,
        endTime: Date
    ): Promise<boolean> {
        const sessionBookings = await Session.getBookings();
        const classBookings = await Class.getBoookings();

        var isAvaliable = true;
        let decider = (item: any) => {
            if (this.hasOverlap(item, roomNum, startTime, endTime)) {
                isAvaliable = false;
            }
        }

        sessionBookings.forEach(decider);
        classBookings.forEach(decider);

        return isAvaliable;
    }

    // TODO: maybe update to not use any
    private static hasOverlap(
        booking: any,
        roomNum: string,
        startTime: Date,
        endTime: Date
    ): boolean {
        //console.log(`Set:\n\t${booking.start_time}\n\t${endTime}\n\t `,booking.start_time <= startTime, `\n\t`, booking.end_time >= startTime)
        if (booking.room_number != roomNum) return false;

        if (booking.start_time <= endTime && booking.end_time >= endTime) {
            return true;
        }else if (booking.start_time <= startTime && booking.end_time >= startTime) {
            return true;
        }

        return false;
    }
}


export class Session {
    public static async bookRoom(
        roomNum: string,
        startTime: Date,
        endTime: Date
    ): Promise<boolean> {
        // check if the room is open
        if (!(await Room.isAvaliable(roomNum, startTime, endTime))) return false;

        const data: typeof sessionTable.$inferInsert = {
            room_number: roomNum,
            start_time: startTime,
            end_time: endTime
        };
        Table.add(data, sessionTable);

        return true;
    }

    public static async getBookings(): Promise<any[]> {
        return await Table.getAll(sessionTable);
    }
}

export class Class {
    public static async bookRoom(
        roomNum: string,
        startTime: Date,
        endTime: Date
    ): Promise<boolean> {
        // check if the room is open
        if (!(await Room.isAvaliable(roomNum, startTime, endTime))) return false;

        const data: typeof classTable.$inferInsert = {
            room_number: roomNum,
            start_time: startTime,
            end_time: endTime
        };
        Table.add(data, classTable);

        return true;
    }

    public static async getBoookings(): Promise<any[]> {
        return await Table.getAll(classTable);
    }
}