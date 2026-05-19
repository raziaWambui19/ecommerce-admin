import { useState } from "react";
 
function Home() {
  const [message, setMessage] = useState("Welcome to the E-commerce Admin");
    return (
        <div className="home"
            style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
                background: "#f1f5",
                padding: "40px",
                fontFamily: "sans-serif"
            }}
        >
            <h1>{message}</h1>
            <p>Use the navigation above to manage your products.</p>
        </div>
    );
}

export default Home;