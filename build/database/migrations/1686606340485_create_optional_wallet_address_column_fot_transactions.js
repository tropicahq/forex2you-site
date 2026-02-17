import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "transactions";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.string("wallet_address").nullable();
        });
    }
    async down() { }
}
//# sourceMappingURL=1686606340485_create_optional_wallet_address_column_fot_transactions.js.map