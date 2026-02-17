import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.raw("alter table `" +
            this.tableName +
            "` modify column `phone_number` varchar(255) not null");
    }
    async down() { }
}
//# sourceMappingURL=1686410167701_turn_phne_number_field_in_users_table_from_integer_to_strings.js.map