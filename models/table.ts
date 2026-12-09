import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { BinaryOperator, eq } from 'drizzle-orm'
// import { createInterface } from 'node:readline/promises';
// import { stdin, stdout } from 'node:process';
import { AnyPgSelectQueryBuilder, CheckTableLikeSelection, GetPgSetOperators, LockConfig, LockStrength, PgCreateSetOperatorFn, PgSelectConfig, PgSelectCrossJoinFn, PgSelectDynamic, PgSelectHKTBase, PgSelectJoinFn, PgSelectKind, PgSelectQueryBuilderHKT, PgSelectWithout, PgSetOperatorExcludedMethods, PgSetOperatorWithResult, SelectedFields, SetOperatorRightSelect } from "./select.types.js";


import { InferInsertModel } from 'drizzle-orm';

import { db } from '../app/defs.js';
import { PgColumn, PgTable, PgTableWithColumns } from 'drizzle-orm/pg-core';
// import { usersTable } from './schema';
// import { getTableConfig, PrimaryKey } from 'drizzle-orm/cockroach-core';
import './schema.js'
import { getTableConfig } from 'drizzle-orm/gel-core';
import { equipmentTable } from './schema.js';


export class Table<T extends PgTable> {
    public static async getConditional(
        value: any, 
        type: any, 
        table: PgTable,
        columns?: SelectedFields
    ): Promise<any[]> {
        return db
            .select(columns)
            .from(table)
            .where(eq(type, value));
    }

    public static async getAll(table: PgTable): Promise<any[]> {
        return db.select().from(table);
    }

    public static async add(
        data: InferInsertModel<PgTable>, 
        table: PgTable
    ): Promise<any[]> {
        return db.insert(table).values(data);
    }  

    public static async updateSingle(
        id: number,
        pk: any,
        value: any,
        type: any,
        table: PgTable
    ) { 
        await db.update(table)
            .set({[type.name]: value})
            .where(eq(pk, id));
    }
}