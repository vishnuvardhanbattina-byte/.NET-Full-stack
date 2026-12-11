"use strict";
class AccountDetails {
    atmPin;
    cardNumber;
    cvv;
    constructor(cardNumber, atmPin, cvv) {
        this.atmPin = atmPin;
        this.cardNumber = cardNumber;
        this.cvv = cvv;
    }
    setAtmPin(atmPin) {
        this.atmPin = atmPin;
    }
    getCardDetails() {
        return {
            "cardNO": this.cardNumber,
            "CCV": this.cvv,
            "atmPIN": this.atmPin
        };
    }
}
let card1 = new AccountDetails(98745612301, 4561, 251);
console.log(card1.getCardDetails());
card1.setAtmPin(5678);
console.log("Updated Pin Details:", card1.getCardDetails());
