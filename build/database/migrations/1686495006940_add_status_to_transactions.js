import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "transactions";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.boolean("status").defaultTo(false);
        });
    }
    async down() { }
}
//# sourceMappingURL=1686495006940_add_status_to_transactions.js.map