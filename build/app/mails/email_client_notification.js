import { BaseMail } from "@adonisjs/mail";
import env from "#start/env";
export default class EmailClient extends BaseMail {
    email;
    body;
    from = env.get("SMTP_USERNAME");
    subject = "";
    constructor(email, _subject, body) {
        super();
        this.email = email;
        this.body = body;
        this.subject = _subject;
    }
    prepare() {
        this.message.to(this.email).htmlView("emails/clientmail", {
            subject: this.subject,
            body: this.body
                .split("\r\n")
                .map((text) => {
                if (text === "") {
                    return `<br>`;
                }
                else {
                    return `<p>${text}</p>`;
                }
            })
                .join(""),
        });
    }
}
//# sourceMappingURL=email_client_notification.js.map