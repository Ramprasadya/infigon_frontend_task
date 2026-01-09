"use client"
import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext<any | null>(null);

const ProductContextProvider = ({ children }: any) => {
  const [products, setProducts] = useState<[]>([]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      // conssole.log(response.data);
      setProducts(response?.data);
    } catch (error) {
      console.log(error)
    }
  };
  useEffect(() => {
    fetchProduct();
  }, []);
  return (
    <ProductContext.Provider value={{ products, setProducts }}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContextProvider
