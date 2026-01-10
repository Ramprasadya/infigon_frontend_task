"use client";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { ProductContext } from "./context/productContext";
import { Product } from "@/types";
import { toast } from "sonner";

const HomePage = () => {
  const [searchProduct, setSearchProduct] = useState<string>("")
  const [category, setCategory] = useState<string>("");
  const {products} = useContext(ProductContext)
 

  const handleSearchOnChnage=(value:string)=>{
         setSearchProduct(value)
  }

  const handleCategoryChange =(e:React.ChangeEvent<HTMLSelectElement>)=>{
    const value = e.target.value
    setCategory(value)
  }
  const handleAddFavorite =(id:number)=>{
    
     const Favorite = products.filter((p:Product)=> p.id === id)
     const getFavorite = JSON.parse(localStorage.getItem('favorite')|| '[]')
     const existProduct = getFavorite.some((p:Product)=> p.id ===id)
     if(existProduct){
      toast.warning("Product Already exist in Favorite")
      return;
     }
     if(getFavorite.length !==0){
       const saved = [...getFavorite,...Favorite]
       localStorage.setItem("favorite", JSON.stringify(saved))
       toast.success('Product Added in Favorite')
     }else{
       localStorage.setItem("favorite", JSON.stringify(Favorite))
       toast.success('Product Added in Favorite')
     }
     

  }

  const filteredProduct = useMemo(() => {
  let data = products;

  if (searchProduct)
    data = data.filter(p =>
      p.title.toLowerCase().includes(searchProduct.toLowerCase())
    );

  if (category)
    data = data.filter(p => p.category === category);

  return data;
}, [products, searchProduct, category]);


// console.log(filteredProduct)
 if(products.length ===0){
    return <h1 className="flex h-screen text-black text-xl w-full justify-center items-center">Loading .......</h1>
  }

  return (
    <div >
      {/* Filtering */}
       <div className=" flex flex-col gap-y-3 sm:flex-row items-center justify-around mt-20">
        <div>
         <input type="text" className="px-4 py-2 border shadow-md rounded-md" value={searchProduct} placeholder="Search Product" onChange={(e:React.ChangeEvent<HTMLInputElement>)=>handleSearchOnChnage(e.target.value)}  />
        </div>
         <select
      value={category}
      onChange={handleCategoryChange}
      className="bg-black text-white px-4 w-1/2 sm:w-auto py-2.5 rounded-base text-sm focus:ring-4 focus:ring-brand-medium"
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
      {filteredProduct.map((item: Product) => {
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
             <div className='flex flex-col sm:flex-row sm:justify-between items-center' >
            <Link
              href={`/products/${item.id}`}
              className="primary-button"
            >
              Read more
            </Link>
           <button onClick={()=>handleAddFavorite(item.id)}  className="primary-button">
            Add To Favorite
           </button>
           </div>
          </div>
      );
    })}
    </div>
    {filteredProduct.length ===0 && <h1 className="flex h-[60vh] text-black text-xl w-full justify-center items-center">No Match Found</h1>}
    </div>
  );
};

export default HomePage;
