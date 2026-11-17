import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { BinaryOperator, eq } from 'drizzle-orm'
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

import { InferInsertModel } from 'drizzle-orm';

import { db } from '../defs';
import { PgColumn, PgTable, PgTableWithColumns } from 'drizzle-orm/pg-core';
import { usersTable } from './schema';
import { getTableConfig, PrimaryKey } from 'drizzle-orm/cockroach-core';


export class Table<T extends PgTable> {
    protected pk: PrimaryKey[];
    constructor(
        protected table: T
    ) {
        this.pk = getTableConfig(table).primaryKeys;
    }


    protected async get(id?: typeof this.pk): Promise<any[]> {
        return []; // TODO
    }

    protected async add(data: InferInsertModel<T>): Promise<boolean> {
        return false; // TODO
    }

    protected async update(id: typeof this.pk, columnID: PgColumn, updatedInfo: unknown): Promise<boolean> {
        return false; // TODO
    }

    protected async delete(id: typeof this.pk): Promise<boolean> {
        return false; // TODO
    }
}