import React from "react";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";
import { Image } from "primereact/image";
import { Divider } from "primereact/divider";
import { useCart } from "./context/CartContext";
import { useNavigate } from "react-router-dom";


const CartDrawer = ({ visible, onHide }) => {
    const {
        cartItems,
        increaseQty,
        decreaseQty,
        subTotal,
        taxAmount,
        discount,
        grandTotal
    } = useCart();

    const navigate = useNavigate();
    return (
        <Sidebar
            visible={visible}
            position="right"
            onHide={onHide}
            className="w-30rem"
            header="🛒 Shopping Cart"
        >
            {/* EMPTY STATE */}
            {cartItems.length === 0 ? (
                <div className="text-center mt-6">
                    <i className="pi pi-shopping-cart text-5xl text-400" />
                    <p className="mt-3 text-600">Your cart is empty</p>
                </div>
            ) : (
                <>
                    {/* ITEMS */}
                    {cartItems.map((item) => (
                        <div key={item.id} className="cart-item mb-3">
                            <div className="flex gap-3 align-items-center">
                                <Image src={item.thumbnail} width="70" preview />

                                <div className="flex-1">
                                    <h5 className="mb-1">{item.title}</h5>
                                    <small className="text-600">
                                        ${item.price} × {item.quantity}
                                    </small>

                                    {/* QUANTITY */}
                                    <div className="flex align-items-center gap-2 mt-2">
                                        <Button
                                            icon="pi pi-minus"
                                            rounded
                                            outlined
                                            size="small"
                                            onClick={() => decreaseQty(item.id)}
                                        />
                                        <span className="font-bold">{item.quantity}</span>
                                        <Button
                                            icon="pi pi-plus"
                                            rounded
                                            outlined
                                            size="small"
                                            onClick={() => increaseQty(item.id)}
                                        />
                                    </div>
                                </div>

                                {/* ITEM TOTAL */}
                                <div className="font-bold">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>

                            <Divider />
                        </div>
                    ))}

                    {/* SUMMARY */}
                    <div className="mt-4">
                        <div className="flex justify-content-between">
                            <span>Subtotal</span>
                            <span>${Number(subTotal).toFixed(2)}</span>
                        </div>

                        <div className="flex justify-content-between mt-2">
                            <span>Tax (18%)</span>
                            <span>${Number(taxAmount).toFixed(2)}</span>
                        </div>

                        <div className="flex justify-content-between mt-2 text-green-500">
                            <span>Discount</span>
                            <span>- ${Number(discount).toFixed(2)}</span>
                        </div>

                        <Divider />

                        <div className="flex justify-content-between text-xl font-bold">
                            <span>Total</span>
                            <span>${Number(grandTotal).toFixed(2)}</span>
                        </div>
                    </div>

                    {/* ACTION */}
                    <Button
                        label="Proceed to Checkout"
                        icon="pi pi-credit-card"
                        className="w-full mt-4"
                        severity="success"
                        onClick={() => {
                            onHide();
                            navigate("/checkout");
                        }}
                    />
                </>
            )}
        </Sidebar>
    );
};

export default CartDrawer;
