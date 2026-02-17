export default class TradesController {
    async handle({ view, auth }) {
        await auth.user?.load("transactions");
        return view.render("pages/[user_name]/trade_center", {
            ...auth.user?.toJSON(),
        });
    }
}
//# sourceMappingURL=trades_controller.js.map