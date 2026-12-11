"use strict";
// implementing only UPI logic
class UPIPaymentProcess {
    UPI(totalPrice) {
        console.log(totalPrice, "Payment Process using UPI");
    }
}
// implementing only NetBanking Logic
class NetBankingPaymentProcess extends UPIPaymentProcess {
    netBanking(totalPrice) {
        console.log(totalPrice, "Payment Process using netBanking");
    }
}
// implementing the remaining CardPayment logic in a concrete class
class CardPaymentProcess extends NetBankingPaymentProcess {
    cardPayment(totalPrice) {
        console.log(totalPrice, "Payment Process using Card");
    }
}
// Creating an object of the concrete class and calling all methods
const payment = new CardPaymentProcess();
payment.UPI(500);
payment.netBanking(1200);
payment.cardPayment(2500);
