'use client'
import ProductCardSkeleton from "@/src/components/cartSkelton";
import LazyLoad from "@/src/components/lazyLoading";
import ProductCard from "@/src/components/shopCart";
import { getPageData } from "@/src/handlers/handlers";
import { getSportProducts } from "@/src/services/api";
import { useProducts } from "@/src/store/homepage/useProducts";
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {
  const {product ,setProducts} = useProducts()
  useEffect(() => {
    getPageData(setProducts , getSportProducts , "result")
  } , []) 
  return (
    <div className="bg-(--bg-page)! w-full">
        <div className="w-full flex justify-start items-center p-2 bg-(--bg-surface)">
          <h1 onClick={() => console.log(product)}>
            Test
          </h1>
        </div>
        <div className="w-full flex justify-start max-md:justify-center items-center flex-wrap">
          {
            product && 
            product.map((item , index) => (
              <div className="w-70 m-5">
              <ProductCard product={item} key={index} />
              </div>
            )) || <>
            <div className="w-70 m-5">
                <ProductCardSkeleton />
            </div>
              <div className="w-70 m-5">
                <ProductCardSkeleton />
            </div>
            <div className="w-70 m-5">
                <ProductCardSkeleton />
            </div>
            </>
          }
        </div>
    </div>
  );
}

