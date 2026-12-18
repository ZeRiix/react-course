export interface Product {
    id: number;
    name: string;
    price: number;
}

export type Routes = {
    method: "GET";
    path: "/products";
    query: {
        page: number;
        search: string;
    };
    responses: {
        code: "200";
        information: "product.findMany";
        body: Product[];
    };
} | {
    method: "POST";
    path: "/products/{productId}/reserve";
    params: {
        productId: number;
    };
    body: {
        quantity: number;
    };
    responses: {
        code: "204";
        information: "product.reserved";
        body: undefined;
    } | {
        code: "409";
        information: "product.outOfStock";
        body: { availableQuantity: number };
    } | {
        code: "409";
        information: "product.limitReached";
        body: undefined;
    };
};
