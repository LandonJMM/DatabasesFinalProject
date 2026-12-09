import {date, integer, pgTable, text, varchar, timestamp, primaryKey} from "drizzle-orm/pg-core"

export const usersTable = pgTable('users', {
    user_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    first_name: text().notNull(),
    last_name: text().notNull(),
    email: text().notNull().unique(),
    phone_number: varchar('15').unique(), // note that this can be null (might need to update out of varchar)
    password_hash: varchar('255').notNull(), // do i need to salt? need to make a has function
    user_type: integer().notNull(), // need to decide what means what (should i use text instead of int?)
    birthdate: date().notNull(), // not null for user authentication durring phone calls
    gender: text().notNull() // currently not null for programing reasons (might switch to int and have them mean diff stuff)
});

export const membersTable = pgTable('members', {
    member_id: integer().references(() => usersTable.user_id).primaryKey(),
    regristraion_date: date().notNull(),
    health_goal: text()
    //billing_date: // how do I do this?
    //membership teir: // is this needed? 
});

export const trainersTable = pgTable('trainers', {
    trainer_id: integer().references(() => usersTable.user_id).primaryKey(),
    // avaliability: 
});

export const administratorsTable = pgTable('administrators', {
    admin_id: integer().references(() => usersTable.user_id).primaryKey(),
});

export const roomsTable = pgTable('rooms', {
    room_number: text().primaryKey(),
    room_name: text(),
    max_occupancy: integer().notNull() // needed for fire code reasons
});

export const equipmentTable = pgTable('equipment', {
    equipment_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    equipment_name: text(),
    operational_status: text().notNull(),
    room_number: text().references(() => roomsTable.room_number)
});

export const maintenanceLogTable = pgTable('maintenanceLog', {
    log_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    equipment_id: integer().references(() => equipmentTable.equipment_id).notNull(),
    admin_id: integer().references(() => administratorsTable.admin_id).notNull(),
    log_date: timestamp().defaultNow(),
    log_type: text().notNull(), // i.e. broken, fixed, delayed
    notes: text()
});

export const sessionTable = pgTable('sessions', {
    session_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    room_number: text().references(() => roomsTable.room_number), 
    trainer_id: integer().references(() => trainersTable.trainer_id),
    start_time: timestamp().notNull(),
    end_time: timestamp().notNull(),
    member_id: integer().references(() => membersTable.member_id)
})

export const classTable = pgTable('classes', {
    class_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    room_number: text().references(() => roomsTable.room_number),
    start_time: timestamp().notNull(),
    end_time: timestamp().notNull(),
    trainer_id: integer().references(() => trainersTable.trainer_id),
    group_id: integer().generatedAlwaysAsIdentity().unique()
});

export const attendeesTable = pgTable('attendees', {
    group_id: integer().references(() => classTable.group_id).notNull(),
    member_id: integer().references(() => membersTable.member_id).notNull()
}, (table) => [
    primaryKey({columns: [table.group_id, table.member_id]})
])

//TODO helth metrics and health goals
export const healthMetricsTable = pgTable('healthMetrics', {
    log_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    member_id: integer().references(() => membersTable.member_id),
    height: integer(),
    weight: integer(),
    heart_rate: integer(),
    date: timestamp().defaultNow()
})