import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Divider } from "primereact/divider";
import { useCart } from "../context/CartContext";
import { generateInvoicePDF } from "../../utils/invoiceGenerator";

const OrderHistory = () => {
    const { orders } = useCart();

    if (!orders.length) {
        return (
            <div className="p-4 text-center">
                <h3>No Orders Found</h3>
                <p className="text-600">You haven’t placed any orders yet.</p>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="mb-4">📦 Order History</h2>

            {orders.map((order) => (
                <Card key={order.orderId} className="mb-4 shadow-2">
                    <div className="flex justify-content-between">
                        <div>
                            <p><b>Order ID:</b> {order.orderId}</p>
                            <p>
                                <b>Date:</b>{" "}
                                {new Date(order.date).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="text-right">
                            <h3 className="text-primary">
                                ${Number(order.grandTotal).toFixed(2)}
                            </h3>
                            <small>Total Paid</small>
                        </div>
                    </div>

                    <Divider />

                    {/* ITEMS */}
                    {order.items.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-content-between mb-2"
                        >
                            <span>
                                {item.title} × {item.quantity}
                            </span>
                            <span>
                                ${(item.price * item.quantity).toFixed(2)}
                            </span>
                        </div>
                    ))}

                    <Divider />

                    <div className="flex justify-content-end gap-2">
                        <Button
                            label="Download Invoice"
                            icon="pi pi-file-pdf"
                            outlined
                            onClick={() =>
                                generateInvoicePDF({
                                    orderId: order.orderId,
                                    cartItems: order.items,
                                    subTotal: order.subTotal,
                                    taxAmount: order.taxAmount,
                                    discount: order.discount,
                                    grandTotal: order.grandTotal
                                })
                            }
                        />
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default OrderHistory;
