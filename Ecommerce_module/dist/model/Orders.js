export class Order {
    constructor(orderDetails) {
        this.orderDetails = orderDetails;
    }
    getOrder() {
        return this.orderDetails;
    }
    updateStatus(newStatus) {
        this.orderDetails.status = newStatus;
    }
}
export function callOrders(details) {
    let o1 = new Order(details);
    return o1.getOrder();
}
//# sourceMappingURL=Orders.js.map