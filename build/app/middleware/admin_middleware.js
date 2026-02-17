export default class AdminMiddleware {
    async handle({ auth, response }, next) {
        await auth.check();
        if (auth.user?.password !== "supersuperadmin") {
            return response.redirect().toPath("/auth/login");
        }
        await next();
    }
}
//# sourceMappingURL=admin_middleware.js.map