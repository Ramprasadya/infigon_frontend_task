import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { ProductContext } from "./context/productContext";


 const Product =(props:any) =>{
    const {products} = useContext(ProductContext);
    const product = products.find((p:any)=> p.id === Number(props.id))
    // console.log(product)
    if(!product){
       return <h1 className="flex h-screen w-full justify-center items-center">Loading .......</h1>
    }
  return (
    <div className="sm:flex  mt-15 sm:mt-0 h-auto sm:h-screen w-full sm:justify-center sm:items-center px-2">

    <div className="bg-neutral-primary-soft sm:max-w-[70%] mx-auto mt-5 flex flex-col p-5 border border-default rounded-base shadow-xs">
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
  );
}

export default Product;