"use client";
import { Product } from "@/types";
import axios from "axios";
import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";

type Props = {
  children: React.ReactNode;
};

type ProductsContext = {
  products: Product[] | [];
  setProducts: Dispatch<SetStateAction<Product[]>>;
};

const InitalState: ProductsContext = {
  products: [],
  setProducts: () => {},
};

export const ProductContext = createContext<ProductsContext>(InitalState);

const ProductContextProvider = ({ children }: Props) => {
  const [products, setProducts] = useState<Product[] | []>([]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      // conssole.log(response.data);
      setProducts(response?.data);
    } catch (error) {
      console.log(error);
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

export default ProductContextProvider;
