import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.integer("total_deposit").unsigned().defaultTo(0);
            table.integer("total_withdraws").unsigned().defaultTo(0);
            table.integer("total_bonus").unsigned().defaultTo(0);
            table.integer("total_referral_bonus").unsigned().defaultTo(0);
        });
    }
    async down() { }
}
//# sourceMappingURL=1686491937591_add_more_columns_to_users.js.map