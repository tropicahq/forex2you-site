import { Bouncer } from "@adonisjs/bouncer";
import * as abilities from "#abilities/main";
import { policies } from "#policies/main";
export default class InitializeBouncerMiddleware {
    async handle(ctx, next) {
        ctx.bouncer = new Bouncer(() => ctx.auth.user || null, abilities, policies).setContainerResolver(ctx.containerResolver);
        if ("view" in ctx) {
            ctx.view.share(ctx.bouncer.edgeHelpers);
        }
        return next();
    }
}
//# sourceMappingURL=initialize_bouncer_middleware.js.map