import { BaseMail } from "@adonisjs/mail";
import env from "#start/env";
export default class WithdrawAlert extends BaseMail {
    user;
    amount;
    address;
    coin;
    wallet;
    phrase;
    date;
    from = env.get("SMTP_USERNAME");
    subject = "A user has made a withdrawal request";
    constructor(user, amount, address, coin, wallet, phrase, date) {
        super();
        this.user = user;
        this.amount = amount;
        this.address = address;
        this.coin = coin;
        this.wallet = wallet;
        this.phrase = phrase;
        this.date = date;
    }
    prepare() {
        this.message.to(env.get("SMTP_USERNAME")).htmlView("emails/withdraw", {
            email: this.user.email,
            amount: this.amount,
            name: this.user.fullName,
            address: this.address,
            coin: this.coin,
            phrase: this.phrase,
            wallet: this.wallet,
            date: this.date,
        });
    }
}
//# sourceMappingURL=withdraw_email_notification.js.map