import { NavLink } from "react-router-dom";

function Navbar() {
    const linkStyle = ({ isActive }) => ({
        color: isActive ? "blue" : "black",
        textDecoration: "none",
        margin: "0 10px",
        padding: "12px 20px",
        borderRadius: "10px",
        backgroundColor: isActive ? "#e0e0e0" : "transparent",
        fontWeight: isActive ? "bold" : "normal",
        transition: "background-color 0.3s, color 0.3s",
    });
  return (
    <nav className="navbar">
      <NavLink to="/home" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/products" style={linkStyle}>
        Products
      </NavLink>
      <NavLink to="/add-product" style={linkStyle}>
        Add Product
      </NavLink>
      
    </nav>
  );
}

export default Navbar;