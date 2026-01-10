"use client";
import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const page = () => {
  const [FavoriteProducts, setFavoriteProducts] = useState<Product[] | []>([]);
  const navigate = useRouter();
  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem("favorite") || "[]");
    setFavoriteProducts(fav);
  }, []);

  const handleRemoveFavorite = (id: number) => {
    const removeFavorite = FavoriteProducts.filter((p: Product) => p.id !== id);
    setFavoriteProducts(removeFavorite);
     localStorage.setItem("favorite",JSON.stringify(removeFavorite))
    toast.success('Product Removed from Favorite')
  };
   if(FavoriteProducts.length ===0){
    setTimeout(() => {
        navigate.push("/")
    }, 3000);
    return <h1 className="flex h-screen text-black text-xl w-full justify-center items-center">No Favorite Product to display</h1>
  }
  return (
    <div>
      <button
        className="px-4 py-2 mt-20 ml-4 sm:ml-10 bg-black text-white rounded-md cursor-pointer"
        onClick={() => navigate.back()}
      >
        Back
      </button>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4  p-4 sm:p-5 md:p-8 lg:p-10 mt-4">
        {FavoriteProducts.map((item: Product) => {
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
                  <span className="text-neutral-500">
                    ({item.rating.count})
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <button
                  onClick={() => handleRemoveFavorite(item.id)}
                  className="primary-button"
                >
                  Remove favorite
                </button>
                <Link href={`/products/${item.id}`} className="primary-button">
                  Read more
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default page;
