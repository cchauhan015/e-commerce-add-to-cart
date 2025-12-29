import React, { useEffect, useState } from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Rating } from "primereact/rating";
import { Tag } from "primereact/tag";
import { Dialog } from "primereact/dialog";
import { Image } from "primereact/image";
import { Divider } from "primereact/divider";
import { Dropdown } from "primereact/dropdown";
import { getProducts } from "../services/productService";
import { useCart } from "./context/CartContext";

const ProductTable = ({ setCartVisible }) => {

    const { addToCart } = useCart();
    // ✅ DATA STATES
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    // ✅ UI STATES
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [visible, setVisible] = useState(false);

    // ✅ SORT STATE
    const [sortOption, setSortOption] = useState(null);

    const sortOptions = [
        { label: "Price: Low to High", value: "price-asc" },
        { label: "Price: High to Low", value: "price-desc" },
        { label: "Rating: Low to High", value: "rating-asc" },
        { label: "Rating: High to Low", value: "rating-desc" }
    ];

    // 🔹 LOAD PRODUCTS
    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);
    };

    // 🔹 APPLY SORTING
    useEffect(() => {
        applySorting();
    }, [sortOption, products]);

    const applySorting = () => {
        let data = [...products];

        if (sortOption) {
            data.sort((a, b) => {
                switch (sortOption) {
                    case "price-asc":
                        return a.price - b.price;
                    case "price-desc":
                        return b.price - a.price;
                    case "rating-asc":
                        return a.rating - b.rating;
                    case "rating-desc":
                        return b.rating - a.rating;
                    default:
                        return 0;
                }
            });
        }

        setFilteredProducts(data);
    };

    // 🔹 CARD TEMPLATES
    const headerTemplate = (product) => (
        <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-15rem object-fit-cover border-round-top"
        />
    );

    const handleAddToCart = (product) => {
        addToCart(product);

        if (typeof setCartVisible === "function") {
            setCartVisible(true); // 🛒 open cart
        }
    };


    const footerTemplate = (product) => (
        <div className="flex justify-content-between align-items-center">
            <Button
                label="View"
                icon="pi pi-eye"
                outlined
                size="small"
                onClick={() => {
                    setSelectedProduct(product);
                    setVisible(true);
                }}
            />

            <Button
                label="Add to Cart"
                icon="pi pi-shopping-cart"
                size="small"
                onClick={() => handleAddToCart(product)}
            />
        </div>
    );


    return (
        <>
            {/* 🔄 SORT DROPDOWN */}
            <div className="mb-4 col-12 md:col-3">
                <Dropdown
                    value={sortOption}
                    options={sortOptions}
                    onChange={(e) => setSortOption(e.value)}
                    placeholder="Sort By"
                    className="w-full"
                    showClear
                />
            </div>

            {/* 🧱 PRODUCT GRID */}
            <div className="grid">
                {filteredProducts.map((product) => (
                    <div className="col-12 sm:col-6 md:col-4 lg:col-3" key={product.id}>
                        <Card
                            header={headerTemplate(product)}
                            footer={footerTemplate(product)}
                            className="h-full shadow-2"
                        >
                            <h4 className="mb-1">{product.title}</h4>
                            <small className="text-600">{product.brand}</small>

                            <div className="flex align-items-center mt-2">
                                <Rating value={product.rating} readOnly cancel={false} />
                                <span className="ml-2 text-sm">({product.rating})</span>
                            </div>

                            <div className="mt-2">
                                <span className="text-xl font-bold text-primary">
                                    ${product.price}
                                </span>
                                <span className="ml-2 text-green-600 text-sm">
                                    {product.discountPercentage}% OFF
                                </span>
                            </div>

                            <p className="text-sm mt-2">
                                {product.description.substring(0, 80)}...
                            </p>

                            <div className="flex flex-wrap gap-2 mt-2">
                                {product.tags?.map((tag, index) => (
                                    <Tag key={index} value={tag} />
                                ))}
                            </div>

                            <div className="mt-3">
                                <Tag
                                    value={product.stock > 0 ? "In Stock" : "Out of Stock"}
                                    severity={product.stock > 0 ? "success" : "danger"}
                                />
                            </div>
                        </Card>
                    </div>
                ))}
            </div>

            {/* 📦 PRODUCT DETAIL DIALOG */}
            <Dialog
                header={selectedProduct?.title}
                visible={visible}
                style={{ width: "70vw" }}
                onHide={() => setVisible(false)}
                modal
            >
                {selectedProduct && (
                    <div className="grid">
                        <div className="col-12 md:col-5">
                            <Image
                                src={selectedProduct.thumbnail}
                                alt={selectedProduct.title}
                                width="100%"
                                preview
                            />
                        </div>

                        <div className="col-12 md:col-7">
                            <h3>{selectedProduct.title}</h3>
                            <p className="text-600">{selectedProduct.brand}</p>

                            <Rating value={selectedProduct.rating} readOnly cancel={false} />

                            <Divider />

                            <p>{selectedProduct.description}</p>

                            <h2 className="text-primary">
                                ${selectedProduct.price}
                                <span className="text-green-600 text-sm ml-2">
                                    {selectedProduct.discountPercentage}% OFF
                                </span>
                            </h2>

                            <Divider />

                            <ul className="list-none p-0 text-sm">
                                <li><b>Category:</b> {selectedProduct.category}</li>
                                <li><b>SKU:</b> {selectedProduct.sku}</li>
                                <li><b>Weight:</b> {selectedProduct.weight}g</li>
                                <li><b>Warranty:</b> {selectedProduct.warrantyInformation}</li>
                                <li><b>Shipping:</b> {selectedProduct.shippingInformation}</li>
                                <li><b>Return:</b> {selectedProduct.returnPolicy}</li>
                            </ul>

                            <Divider />

                            <div className="flex gap-2">
                                <Button label="Add to Cart" icon="pi pi-shopping-cart" />
                                <Button label="Buy Now" icon="pi pi-credit-card" severity="success" />
                            </div>
                        </div>
                    </div>
                )}
            </Dialog>
        </>
    );
};

export default ProductTable;
