import { BaseMail } from "@adonisjs/mail";
import env from "#start/env";
export default class DepositAlert extends BaseMail {
    user;
    amount;
    coin;
    address;
    date;
    from = env.get("SMTP_USERNAME");
    subject = "User made deposit";
    constructor(user, amount, coin, address, date) {
        super();
        this.user = user;
        this.amount = amount;
        this.coin = coin;
        this.address = address;
        this.date = date;
    }
    prepare() {
        this.message.to(env.get("SMTP_USERNAME")).htmlView("emails/deposit", {
            email: this.user.email,
            amount: this.amount,
            name: this.user.fullName,
            coin: this.coin,
            address: this.address,
            date: this.date,
        });
    }
}
//# sourceMappingURL=deposit_alert_notification.js.map