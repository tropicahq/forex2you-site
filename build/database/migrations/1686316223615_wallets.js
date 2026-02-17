import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "wallets";
    async up() {
        this.schema.createTable(this.tableName, (table) => {
            table.increments("id");
            table.string("wallet_name").notNullable();
            table.string("wallet_address").notNullable();
            table.timestamp("created_at", { useTz: true });
            table.timestamp("updated_at", { useTz: true });
        });
    }
    async down() {
        this.schema.dropTable(this.tableName);
    }
}
//# sourceMappingURL=1686316223615_wallets.js.map