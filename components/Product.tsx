import Image from "next/image";
import Link from "next/link";
import React, { useContext } from "react";
import { ProductContext } from "./context/productContext";
import { useRouter } from "next/navigation";
import { type Product } from "@/types";

type Props ={
   id:string
}

 const Product:React.FC<Props> =({id}) =>{
  const navigate = useRouter()
    const {products} = useContext(ProductContext);
    const product = products.find((p:Product)=> p.id === Number(id))
    // console.log(product)
    if(!product){
       return <h1 className="flex h-screen w-full justify-center items-center">Loading .......</h1>
    }
    
  return (
    <div>
     <button className="px-4 py-2 mt-20 ml-4 sm:ml-10 bg-black text-white rounded-md cursor-pointer" onClick={()=>navigate.back()}>Back</button>
    <div className="sm:flex sm:flex-col sm:mt-0 mt-5 h-auto sm:h-full w-full sm:justify-center sm:items-center px-2">
     
    <div className="bg-neutral-primary-soft sm:max-w-[70%] mx-auto  flex flex-col p-5 border border-default rounded-base shadow-xs">
      <div className="relative w-full h-48 mb-4">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="rounded-base object-contain"
          sizes="(max-width: 640px) 100vw, 400px"
        />
      </div>
      <span className="text-xs font-medium text-neutral-600 uppercase tracking-wide">
        {product.category}
      </span>
      <h2 className="mt-2 text-xl font-semibold text-heading line-clamp-2">
        {product.title}
      </h2>
      <p className="mt-2 text-sm text-body line-clamp-4">
        {product.description}
      </p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-semibold text-heading">
          ${product.price}
        </span>

        <div className="flex items-center gap-1 text-sm text-body">
          ⭐ {product.rating.rate}
          <span className="text-neutral-500">
            ({product.rating.count})
          </span>
        </div>
      </div>
    </div>
    </div>
    </div>
  );
}

export default Product;