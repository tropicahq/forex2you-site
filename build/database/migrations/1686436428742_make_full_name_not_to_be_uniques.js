import { BaseSchema } from "@adonisjs/lucid/schema";
export default class extends BaseSchema {
    tableName = "users";
    async up() {
        this.schema.raw("alter table `" +
            this.tableName +
            "` drop index `users_full_name_unique`");
    }
    async down() {
    }
}
//# sourceMappingURL=1686436428742_make_full_name_not_to_be_uniques.js.map