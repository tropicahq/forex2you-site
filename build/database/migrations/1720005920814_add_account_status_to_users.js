import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.string("account_status").nullable();
        });
    }
    async down() {
        this.schema.alterTable(this.tableName, (_table) => { });
    }
}
//# sourceMappingURL=1720005920814_add_account_status_to_users.js.map