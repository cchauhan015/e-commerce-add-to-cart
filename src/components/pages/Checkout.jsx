import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { RadioButton } from "primereact/radiobutton";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const {
        cartItems,
        subTotal,
        taxAmount,
        discount,
        grandTotal
    } = useCart();

    const navigate = useNavigate();
    return (
        <div className="grid p-4">

            {/* LEFT: ADDRESS + PAYMENT */}
            <div className="col-12 md:col-7">
                <Card title="Shipping Address">
                    <div className="grid">
                        <div className="col-12 md:col-6">
                            <InputText placeholder="Full Name" className="w-full mb-3" />
                        </div>
                        <div className="col-12 md:col-6">
                            <InputText placeholder="Mobile Number" className="w-full mb-3" />
                        </div>
                        <div className="col-12">
                            <InputText placeholder="Address" className="w-full mb-3" />
                        </div>
                        <div className="col-12 md:col-6">
                            <InputText placeholder="City" className="w-full mb-3" />
                        </div>
                        <div className="col-12 md:col-6">
                            <InputText placeholder="Pincode" className="w-full mb-3" />
                        </div>
                    </div>
                </Card>

                <Card title="Payment Method" className="mt-3">
                    <div className="flex flex-column gap-3">
                        <div>
                            <RadioButton inputId="cod" name="payment" checked />
                            <label htmlFor="cod" className="ml-2">Cash on Delivery</label>
                        </div>
                        <div>
                            <RadioButton inputId="card" name="payment" />
                            <label htmlFor="card" className="ml-2">Credit / Debit Card</label>
                        </div>
                        <div>
                            <RadioButton inputId="upi" name="payment" />
                            <label htmlFor="upi" className="ml-2">UPI</label>
                        </div>
                    </div>
                </Card>
            </div>

            {/* RIGHT: ORDER SUMMARY */}
            <div className="col-12 md:col-5">
                <Card title="Order Summary">
                    {cartItems.map((item) => (
                        <div key={item.id} className="mb-2">
                            <div className="flex justify-content-between">
                                <span>{item.title} × {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        </div>
                    ))}

                    <Divider />

                    <div className="flex justify-content-between">
                        <span>Subtotal</span>
                        <span>${subTotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-content-between">
                        <span>Tax (18%)</span>
                        <span>${taxAmount.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-content-between text-green-500">
                        <span>Discount</span>
                        <span>- ${discount.toFixed(2)}</span>
                    </div>

                    <Divider />

                    <div className="flex justify-content-between text-xl font-bold">
                        <span>Total</span>
                        <span className="text-primary">
                            ${grandTotal.toFixed(2)}
                        </span>
                    </div>

                    <Button
                        label="Place Order"
                        icon="pi pi-check"
                        className="w-full mt-4"
                        severity="success"
                        onClick={() => navigate("/success")}
                    />
                </Card>
            </div>

        </div>
    );
};

export default Checkout;
