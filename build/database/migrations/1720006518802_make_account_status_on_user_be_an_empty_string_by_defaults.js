import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.raw(`ALTER TABLE ` +
            this.tableName +
            ` MODIFY account_status VARCHAR(255) DEFAULT '';
`);
    }
    async down() {
        this.schema.alterTable(this.tableName, (_table) => { });
    }
}
//# sourceMappingURL=1720006518802_make_account_status_on_user_be_an_empty_string_by_defaults.js.map