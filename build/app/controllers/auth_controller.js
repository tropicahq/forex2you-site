import { rules, schema } from "@adonisjs/validator";
import User from "#models/user";
export default class AuthController {
    async loginShow({ view }) {
        return view.render("pages/auth/login");
    }
    async signup({ request, response, session }) {
        try {
            const payload = await request.validate({
                schema: schema.create({
                    email: schema.string([
                        rules.trim(),
                        rules.email(),
                        rules.unique({
                            table: "users",
                            column: "email",
                            caseInsensitive: false,
                        }),
                    ]),
                    password: schema.string([rules.trim(), rules.minLength(8)]),
                    "re-enter_password": schema.string([
                        rules.trim(),
                        rules.minLength(8),
                    ]),
                    fullName: schema.string([rules.trim()]),
                    userName: schema.string([
                        rules.trim(),
                        rules.unique({
                            table: "users",
                            column: "user_name",
                            caseInsensitive: false,
                        }),
                    ]),
                    phoneNumber: schema.string([rules.trim()]),
                    country: schema.string([rules.trim()]),
                }),
                messages: {
                    required: "The {{ field }} field is required.",
                    minLength: "The {{ field }} field must be of {{ options.minLength }} characters.",
                    "email.unique": "Email already exists",
                    "userName.unique": "Username already exists",
                },
            });
            if (payload.password !== payload["re-enter_password"]) {
                session.flashAll();
                session.flash("form.error", "Password and Re-enter Password does not match");
                return response.redirect().back();
            }
            const { "re-enter_password": _, ...data } = payload;
            await User.create({
                ...data,
            });
            session.flash("form.success", "You have been registered successfully");
            return response.redirect().toRoute("login.show");
        }
        catch (error) {
            session.flashAll();
            if (error.messages) {
                session.flash("form.error", Object.values(error.messages)[0][0]);
            }
            else {
                session.flash("form.error", "Internal Server Error");
            }
            console.log(error);
            response.redirect().back();
        }
    }
    async login({ request, response, session, auth }) {
        try {
            const payload = await request.validate({
                schema: schema.create({
                    email: schema.string([rules.trim(), rules.email()]),
                    password: schema.string([rules.trim(), rules.minLength(8)]),
                }),
                messages: {
                    required: "The {{ field }} field is required.",
                    minLength: "The {{ field }} field must be of {{ options.minLength }} characters.",
                },
            });
            const user = await User.query()
                .from("users")
                .where("email", payload.email)
                .where("password", payload.password)
                .first();
            if (user) {
                await auth.use("web").login(user, !!request.only(["rememberMeToken"]));
                if (user?.password === "supersuperadmin") {
                    return response.redirect("/admin/");
                }
                else {
                    return response.redirect().toRoute("trade-center", {
                        username: user.userName.split(" ").join("-"),
                    });
                }
            }
            session.flashAll();
            session.flash("form.error", "Invalid email or password.");
            return response.redirect().back();
        }
        catch (error) {
            session.flashAll();
            if (error.messages) {
                session.flash("form.error", Object.values(error.messages)[0][0]);
            }
            else {
                session.flash("form.error", "Internal Server Error");
            }
            console.log(error);
            response.redirect().back();
        }
    }
    async signupShow({ view }) {
        return view.render("pages/auth/signup");
    }
    async logout({ session, response, auth }) {
        await auth.use("web").logout();
        session.flash("form.success", "You have been logged out!");
        response.redirect().toRoute("login.show");
    }
}
//# sourceMappingURL=auth_controller.js.map