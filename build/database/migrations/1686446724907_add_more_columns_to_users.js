import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.alterTable(this.tableName, (table) => {
            table.integer("trade_duration").unsigned().defaultTo(0);
            table.integer("profit_positivity").unsigned().defaultTo(0);
            table.integer("profit_percentage").unsigned().defaultTo(0);
            table.string("valid_thru_day").defaultTo("08");
            table.string("valid_thru_month").defaultTo("08");
        });
    }
    async down() { }
}
//# sourceMappingURL=1686446724907_add_more_columns_to_users.js.map