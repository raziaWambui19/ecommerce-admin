import useProducts from "../hooks/useProducts";
import { useState } from "react";
import { Link } from "react-router-dom";

function Products() {
    const { products } = useProducts();
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );
    return (
        <div className="products"
            style={{
                minHeight: "100vh",
                background: "#f1f5",
                padding: "40px",
                fontFamily: "sans-serif"
            }

            }
        >
            <h1
                style={{
                    fontSize: "2.5rem",
                    marginBottom: "20px",
                    color: "#333"
                }}
            >Products</h1>
            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredProducts.map((product) => (
                <div key={product.id} className="product"
                    style={{
                        background: "#ffffff",
                        padding: "20px",
                        borderRadius: "10px",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                        marginBottom: "20px"
                    }

                    }
                >
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <p>${Number(product.price || 0.00).toFixed(2)}</p>

                    <Link to={`/edit-product/${product.id}`}>
                        <button
                            style={{
                                padding: "10px 20px",
                                border: "none",
                                backgroundColor: "#007bff",
                                color: "#fff",
                                cursor: "pointer"
                            }}
                        >
                            Edit Product
                        </button>
                    </Link>
                </div>
            ))}

        </div>
    );
}

export default Products;