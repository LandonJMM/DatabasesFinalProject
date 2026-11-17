import { datetime, int } from "drizzle-orm/mssql-core";
import {date, integer, pgTable, text, varchar} from "drizzle-orm/pg-core"

export const usersTable = pgTable('users', {
    user_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    first_name: text().notNull(),
    last_name: text().notNull(),
    email: text().notNull().unique(),
    phone_number: varchar('15').unique(), // note that this can be null (might need to update out of varchar)
    username: text().notNull().unique(), // used for login porpuses
    password_hash: varchar('255').notNull(), // do i need to salt? need to make a has function
    user_type: integer().notNull(), // need to decide what means what (should i use text instead of int?)
    birthdate: date().notNull(), // not null for user authentication durring phone calls
    gender: text().notNull() // currently not null for programing reasons (might switch to int and have them mean diff stuff)
});

export const membersTable = pgTable('members', {
    user_id: integer().primaryKey(), // forieng key (need to figure out how to do that)
    regristraion_date: date().notNull(),
    //billing_date: // how do I do this?
    //membership teir: // is this needed? 
});

export const trainersTable = pgTable('trainers', {
    user_id: integer().primaryKey(), // same issue as the members table
    // avaliability: // how do i do this?
});

export const administratorsTable = pgTable('administrators', {
    user_id: integer().primaryKey(), // same as members table
    // do I need anything else? or do I even need this table? (can this just be in the users table?)
});

export const roomsTable = pgTable('rooms', {
    room_number: text().primaryKey(),
    room_name: text(),
    max_occupancy: integer().notNull() // needed for fire code reasons
});

export const equipmentTable = pgTable('equipment', {
    equipment_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    equipment_name: text(),
    operational_status: text().notNull() // should this be an int? can not be changed by users. will only update when a new log is added or the mechine is new and just addded
});

export const maitneceLogTable = pgTable('maitneceLog', {
    equipment_id: integer().primaryKey(), // need to figure out how to do forieng key
    log_date: date().notNull(),
    log_type: text().notNull(), // i.e. maitence request, fixed, delayed
    notes: text()
});

export const classTable = pgTable('classes', {
    class_id: integer().primaryKey().generatedAlwaysAsIdentity(),
    room_number: text(), // forigen key TODO
    // trainers TODO
    class_date: datetime().notNull(),
    //class_time: datetime().notNull()
    //members TODO
});

// TODO helth metrics and health goals