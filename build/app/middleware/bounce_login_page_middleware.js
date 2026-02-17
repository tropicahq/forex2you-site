export default class BounceLoginPageMiddleware {
    async handle({ auth, response }, next) {
        await auth.check();
        if (auth.user) {
            if (auth.user.password === "supersuperadmin") {
                return response.redirect().toPath("/admin/");
            }
            else {
                return response
                    .redirect()
                    .toRoute("trade-center", { username: auth.user?.userName });
            }
        }
        else {
            await next();
        }
    }
}
//# sourceMappingURL=bounce_login_page_middleware.js.map