import { useState } from "react";
import { addProduct } from "../services/Api.js";

function AddProduct() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newProduct = { name, description, price: parseFloat(price) };
        await addProduct(newProduct);
        setName("");
        setDescription("");
        setPrice("");
    };

    return (
        <div className="add-product"
        style={{
            minHeight: "100vh",
            background: "#f1f5",
            padding: "40px",
            fontFamily: "sans-serif"
        }}
        >
            <h1>Add Product</h1>
            <form onSubmit={handleSubmit}
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px"
            }}
            >
                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <textarea
                    placeholder="Product Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <button type="submit">Add Product</button>
            </form>
        </div>
    );
}

export default AddProduct;