import { OrderType } from "../types/OrderType.js";
export declare class Order {
    private orderDetails;
    constructor(orderDetails: OrderType);
    getOrder(): OrderType;
    updateStatus(newStatus: string): void;
}
export declare function callOrders(details: OrderType): OrderType;
//# sourceMappingURL=Orders.d.ts.map