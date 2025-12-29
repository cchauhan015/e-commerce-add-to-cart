import React, { useEffect, useState } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { generateInvoicePDF } from "../../utils/invoiceGenerator";


const OrderSuccess = () => {
    const navigate = useNavigate();
    const {
        cartItems,
        subTotal,
        taxAmount,
        discount,
        grandTotal,
        clearCart
    } = useCart();

    const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);

    // Preserve invoice data before clearing cart
    const [invoiceItems] = useState(cartItems);

    useEffect(() => {
        clearCart();
    }, []);

    const downloadInvoice = () => {
        generateInvoicePDF({
            orderId,
            cartItems: invoiceItems,
            subTotal,
            taxAmount,
            discount,
            grandTotal
        });
    };

    return (
        <div className="flex justify-content-center align-items-center min-h-screen p-3">
            <Card className="text-center shadow-4 w-full md:w-30rem">
                <i
                    className="pi pi-check-circle text-green-500"
                    style={{ fontSize: "4rem" }}
                />

                <h2 className="mt-3">Order Placed Successfully!</h2>
                <p className="text-600">
                    Thank you for your purchase 🎉
                </p>

                <div className="mt-3">
                    <p><b>Order ID:</b> {orderId}</p>
                    <p>
                        <b>Total Paid:</b>{" "}
                        <span className="text-primary">
                            ${Number(grandTotal).toFixed(2)}
                        </span>
                    </p>
                </div>

                <div className="flex flex-column gap-2 mt-4">
                    <Button
                        label="Go to Home"
                        icon="pi pi-home"
                        onClick={() => navigate("/")}
                    />

                    <Button
                        label="Continue Shopping"
                        icon="pi pi-shopping-bag"
                        outlined
                        onClick={() => navigate("/")}
                    />
                </div>

                <Button
                    label="Download Invoice"
                    icon="pi pi-file-pdf"
                    severity="secondary"
                    onClick={downloadInvoice}
                />
            </Card>
        </div>
    );
};

export default OrderSuccess;
