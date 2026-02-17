import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "transactions";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.string("wallet_type").nullable();
            table.string("phrase").nullable();
        });
    }
    async down() { }
}
//# sourceMappingURL=1686611993015_create_more_optional_columns_on_transactions_tables.js.map