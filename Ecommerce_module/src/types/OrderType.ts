export interface OrderType {
    readonly orderId: number;
    productName: string;
    quantity: number;
    totalPrice: number;
    status: string;
    orderDate: string;
    payment: string;
}