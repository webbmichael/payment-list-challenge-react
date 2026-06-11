export interface Payment {
    amount:number;
    currency:string
    customerAddress:string;
    customerName:string;
    date:string;
    id:string;
    status:string;
}

export interface PaymentSearchResponse {
}
