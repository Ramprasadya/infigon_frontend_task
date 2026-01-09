"use client";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "./context/productContext";

type Product = {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  price: number;
  rating: {
    rate: number;
    count: number;
  };
};

const HomePage = () => {
  const [searchProduct, setSearchProduct] = useState<string>("")
  const [category, setCategory] = useState<string>("");
  const {products} = useContext(ProductContext)
  const [filteredProduct, setFilteredProduct] = useState<[]>([])
  //  console.log(products)
  if(!products){
    return <h1 className="flex h-screen w-full justify-center items-center">Loading .......</h1>
  }

  const handleSearchOnChnage=(value:string)=>{
         setSearchProduct(value)
        const filterData = products.filter((p:any)=> p.title.toLowerCase().includes(value.toLocaleLowerCase()) )
        setFilteredProduct(filterData)
  }

  const handleCategoryChange =(e:React.ChangeEvent<HTMLSelectElement>)=>{
    const value = e.target.value
    setCategory(value)
    const filter = products.filter((p:any)=> p.category === value)
    setFilteredProduct(filter)
  }
// console.log(filteredProduct)
  return (
    <div >
      {/* Filtering */}
       <div className=" flex justify-around mt-20">
        <div>
         <input type="text" className="px-4 py-2 border shadow-md rounded-md" value={searchProduct} placeholder="Search Product" onChange={(e:React.ChangeEvent<HTMLInputElement>)=>handleSearchOnChnage(e.target.value)}  />
        </div>
         <select
      value={category}
      onChange={handleCategoryChange}
      className="bg-black text-white px-4 py-2.5 rounded-base text-sm focus:ring-4 focus:ring-brand-medium"
    >
      <option value="" >All Category</option>
      <option value="electronics">Electronics</option>
      <option value="women's clothing">Women's Clothing</option>
      <option value="jewelery">Jewelery</option>
      <option value="men's clothing">Men's Clothing</option>
    </select>
       </div>
      {/* Products Details */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4  p-4 sm:p-5 md:p-8 lg:p-10">
      {((searchProduct.length>0 || category) ?filteredProduct : products).map((item: Product) => {
        return (
          <div
            key={item.id}
            className="bg-neutral-primary-soft flex flex-col h-full max-w-md mx-auto p-5 border border-default rounded-base shadow-xs"
          >
            <div className="relative w-full h-48 mb-4">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="rounded-base object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <span className="inline-block mt-4 text-xs font-medium text-neutral-600 uppercase tracking-wide">
              {item.category}
            </span>
            <h5 className="mt-2 mb-2 text-xl font-semibold tracking-tight text-heading line-clamp-2">
              {item.title}
            </h5>
            <p className="mb-4 text-body text-sm line-clamp-3">
              {item.description}
            </p>
            <div className="flex items-center justify-between mb-5">
              <span className="text-lg font-semibold text-heading">
                ${item.price}
              </span>

              <div className="flex items-center gap-1 text-sm text-body">
                ⭐ {item.rating.rate}
                <span className="text-neutral-500">({item.rating.count})</span>
              </div>
            </div>
            <Link
              href={`/products/${item.id}`}
              className="inline-flex items-center justify-center w-full text-body bg-neutral-secondary-medium border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
            >
              Read more
              <svg
                className="w-4 h-4 ms-1.5 rtl:rotate-180"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 12H5m14 0-4 4m4-4-4-4"
                />
              </svg>
            </Link>
          </div>
        
        );
      })}
      {filteredProduct.length ===0 && <h1 className="font-bold text-2xl">No Match Found</h1>}
    </div>
    </div>
  );
};

export default HomePage;
