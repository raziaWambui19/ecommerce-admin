import { useEffect, useState } from "react";
import { getProducts } from "../services/Api.js";

function useProducts() {
  const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts().then(setProducts);
    }, []);

  return { products, setProducts };
}

export default useProducts;