import { Bouncer } from "@adonisjs/bouncer";
export const canPerformNormalUserActions = Bouncer.ability((_user) => {
    return true;
});
//# sourceMappingURL=main.js.map