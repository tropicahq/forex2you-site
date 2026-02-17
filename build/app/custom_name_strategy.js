import string from "@adonisjs/core/helpers/string";
import { CamelCaseNamingStrategy } from "@adonisjs/lucid/orm";
export class MyCustomNamingStrategy extends CamelCaseNamingStrategy {
    columnName(_model, propertyName) {
        return string.snakeCase(propertyName);
    }
    serializedName(_model, propertyName) {
        return string.snakeCase(propertyName);
    }
}
//# sourceMappingURL=custom_name_strategy.js.map