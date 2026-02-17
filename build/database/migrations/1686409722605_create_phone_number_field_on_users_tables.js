import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.integer("phone_number").notNullable();
        });
    }
    async down() { }
}
//# sourceMappingURL=1686409722605_create_phone_number_field_on_users_tables.js.map