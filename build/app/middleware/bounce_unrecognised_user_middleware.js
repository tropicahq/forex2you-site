export default class BounceUnrecognisedUserMiddleware {
    async handle({ auth, response, params, request }, next) {
        if (auth.isAuthenticated &&
            params.username.split("-").join(" ") !== auth.user?.userName) {
            await auth.use("web").logout();
            return response.status(302).redirect().toRoute("login.show");
        }
        else {
            await next();
        }
    }
}
//# sourceMappingURL=bounce_unrecognised_user_middleware.js.map