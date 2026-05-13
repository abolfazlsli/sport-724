'use client'
import ProductDetailClient from "@/src/components/productDetale"
import { getPageData } from "@/src/handlers/handlers"
import { getProductInfo } from "@/src/services/api"
import { ProductDetail } from "@/src/types/productsAPI"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function Page() {
    const {id} = useParams()
    const [pageData , setPageData] = useState<ProductDetail | null>()
    useEffect(() => {
        getPageData(setPageData ,async () => await getProductInfo(Number(id)) , "result")
    } , [])
    return (
        pageData && 
        <ProductDetailClient product={pageData} />
    )
}