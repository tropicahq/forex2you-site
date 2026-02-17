import { defineConfig, transports } from "@adonisjs/mail";
import env from "#start/env";
const mailConfig = defineConfig({
    default: "smtp",
    mailers: {
        smtp: transports.smtp({
            host: env.get("SMTP_HOST"),
            port: env.get("SMTP_PORT"),
            auth: {
                type: "login",
                user: env.get("SMTP_USERNAME"),
                pass: env.get("SMTP_PASSWORD"),
            },
        }),
        resend: transports.resend({
            key: env.get("RESEND_API_KEY"),
            baseUrl: "https://api.resend.com",
        }),
    },
});
export default mailConfig;
//# sourceMappingURL=mail.js.map