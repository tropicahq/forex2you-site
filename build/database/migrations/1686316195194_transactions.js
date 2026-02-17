import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "transactions";
    async up() {
        this.schema.createTable(this.tableName, (table) => {
            table.increments("id").primary();
            table
                .integer("user_id")
                .unsigned()
                .references("id")
                .inTable("users")
                .onDelete("CASCADE");
            table.integer("amount").unsigned().notNullable();
            table.enu("transaction_type", ["DEPOSIT", "WITHDRAWAL"]).notNullable();
            table.timestamp("created_at", { useTz: true }).notNullable();
            table.timestamp("updated_at", { useTz: true }).notNullable();
        });
    }
    async down() {
        this.schema.dropTable(this.tableName);
    }
}
//# sourceMappingURL=1686316195194_transactions.js.map