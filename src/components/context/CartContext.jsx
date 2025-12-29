import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // ➕ ADD TO CART
    const addToCart = (product) => {
        if (!product || !product.id) {
            console.warn("Invalid product added to cart:", product);
            return;
        }

        setCartItems((prev) => {
            const existing = prev.find(
                (p) => p && p.id === product.id
            );

            if (existing) {
                return prev.map((p) =>
                    p.id === product.id
                        ? { ...p, quantity: Number(p.quantity || 0) + 1 }
                        : p
                );
            }

            return [...prev, { ...product, quantity: 1 }];
        });
    };

    // ➕➖ QUANTITY
    const increaseQty = (id) => {
        if (!id) return;

        setCartItems((prev) =>
            prev.map((p) =>
                p.id === id
                    ? { ...p, quantity: Number(p.quantity || 0) + 1 }
                    : p
            )
        );
    };

    const decreaseQty = (id) => {
        if (!id) return;

        setCartItems((prev) =>
            prev
                .map((p) =>
                    p.id === id
                        ? { ...p, quantity: Number(p.quantity || 0) - 1 }
                        : p
                )
                .filter((p) => p.quantity > 0)
        );
    };
    // 🔢 CALCULATIONS (✅ ALWAYS NUMBERS)
    const subTotal = cartItems.reduce((sum, item) => {
        const price = Number(item?.price) || 0;
        const qty = Number(item?.quantity) || 0;
        return sum + price * qty;
    }, 0);

    console.log("subTotal>>>>>>>>>>>>>>>>", subTotal)

    const taxRate = 0.18;
    const taxAmount = subTotal * taxRate;
    const discount = subTotal > 500 ? 50 : 0;
    const grandTotal = subTotal + taxAmount - discount;

    const cartCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const clearCart = () => {
        setCartItems([]);
    };

    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem("orders");
        return saved ? JSON.parse(saved) : [];
    });

    const placeOrder = () => {
        const order = {
            orderId: "ORD-" + Math.floor(100000 + Math.random() * 900000),
            items: cartItems,
            subTotal,
            taxAmount,
            discount,
            grandTotal,
            date: new Date().toISOString()
        };

        const updatedOrders = [order, ...orders];

        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));

        setCartItems([]); // clear cart
        return order;
    };


    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                increaseQty,
                decreaseQty,
                cartCount,
                subTotal,
                taxAmount,
                discount,
                grandTotal,
                placeOrder,
                orders
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
