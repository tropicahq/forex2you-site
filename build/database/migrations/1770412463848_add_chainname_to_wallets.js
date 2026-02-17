import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "wallets";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.string("block_chain").defaultTo("");
        });
    }
    async down() {
    }
}
//# sourceMappingURL=1770412463848_add_chainname_to_wallets.js.map