import { Table } from "./table";
import { administratorsTable, equipmentTable, maintenanceLogTable } from "./schema";
import { Admin } from "./admin";

export class Equipment {
    private static async update(id: number, value: any, type: any) {
        await Table.updateSingle( // TODO: might need to return promis for it to sync
            id,
            equipmentTable.equipment_id,
            value,
            type,
            equipmentTable
        );
    }

    public static async updateEquipment(id: number, status: string) { // TODO: no error handaling
        this.update(id, status, equipmentTable.operational_status);
    }

    public static async moveRoom(id: number, room_number: string) {
        // TODO: make sure the room exists
        this.update(id, room_number, equipmentTable.room_number);
    }

    public static async getStatus(): Promise<any[]> {
        return Table.getAll(equipmentTable);
    }
}

export class MaintenaceLog {
    public static async addLog(
        admin_id: number,
        equipment_id: number,
        log_type: string,
        notes: string
    ) {
        //make sure that this is an admin
        if (!(await Admin.isAdmin(admin_id))) {
            console.log("not an admin");
            return; // TODO: no error handaling
        }

        // add the new log
        const data: typeof maintenanceLogTable.$inferInsert = {
            admin_id: admin_id,
            equipment_id: equipment_id,
            log_type: log_type,
            notes: notes
        }    
        await Table.add(data, maintenanceLogTable);
        await Equipment.updateEquipment(equipment_id, log_type);
    }

    public static async getLogs(): Promise<any[]> {
        return await Table.getAll(maintenanceLogTable);
    }
}