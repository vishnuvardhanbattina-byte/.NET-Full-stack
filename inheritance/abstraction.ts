interface Transaction {
    UPI(totalPrice: number): void;
    netBanking(totalPrice: number): void;
    cardPayment(totalPrice: number): void;
}

// implementing only UPI logic
abstract class UPIPaymentProcess implements Transaction {
    UPI(totalPrice: number): void {
        console.log(totalPrice, "Payment Process using UPI");
    }
    abstract netBanking(totalPrice: number): void;
    abstract cardPayment(totalPrice: number): void;
}

// implementing only NetBanking Logic
abstract class NetBankingPaymentProcess extends UPIPaymentProcess {
    netBanking(totalPrice: number): void {
        console.log(totalPrice, "Payment Process using netBanking");
    }
    abstract cardPayment(totalPrice: number): void;
}

// implementing the remaining CardPayment logic in a concrete class
class CardPaymentProcess extends NetBankingPaymentProcess {
    cardPayment(totalPrice: number): void {
        console.log(totalPrice, "Payment Process using Card");
    }
}

// Creating an object of the concrete class and calling all methods
const payment = new CardPaymentProcess();
payment.UPI(500);
payment.netBanking(1200);
payment.cardPayment(2500);