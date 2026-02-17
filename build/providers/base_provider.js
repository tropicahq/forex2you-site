import { BaseModel } from "@adonisjs/lucid/orm";
import { MyCustomNamingStrategy } from "../app/custom_name_strategy.js";
export default class BaseProvider {
    app;
    constructor(app) {
        this.app = app;
    }
    register() { }
    async boot() {
        BaseModel.namingStrategy = new MyCustomNamingStrategy();
    }
    async start() { }
    async ready() { }
    async shutdown() { }
}
//# sourceMappingURL=base_provider.js.map