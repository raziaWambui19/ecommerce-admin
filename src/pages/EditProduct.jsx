import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateProduct } from "../services/Api.js";

function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
        .then((response) => response.json())
        .then((data) => {
            setName(data.name);
            setDescription(data.description);
            setPrice(data.price);
        });
}, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        await updateProduct(id, {
            name,
            description,
            price: Number(price)
        });

        alert("Product updated successfully!");
        navigate("/products");
    };

    return (
        <div className="edit-product"
        
        style={{
            minHeight: "100vh",
            background: "#f1f5",
            padding: "40px",
            fontFamily: "sans-serif"
        }}
        >
            <h1>Edit Product</h1>
            <form onSubmit={handleSubmit}
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px"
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
                <button type="submit">Update Product</button>
            </form>
        </div>
    );
}

export default EditProduct; 