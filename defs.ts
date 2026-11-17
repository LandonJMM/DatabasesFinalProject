import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm'
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';


import { AnyTable, InferInsertModel } from 'drizzle-orm';
import { int } from 'drizzle-orm/mssql-core';


// do i want the type or just have the db sotred here?
//export const type Database = 
export const db = drizzle(process.env.DATABASE_URL!); // is this bad practice?

export function hash(input: string): string {
    return ""; // TODO
}

// //export { Table } from 'drizzle-orm';
// export type Table<T extends AnyTable => = T;
// export type Entrie = InferInsertModel<Table>;