'use client'
import Icon from "@uiw/react-icon"
import { useState } from "react"
import Logo from "../../../public/logo.webp"
import { Image } from "antd"

export const SearchBox = () => {
    const [searchPage , setSearchPage] = useState<boolean>(false)
    return (
        <div
            className={"flex w-full bg-(--bg-elevated) ring-1 ring-gray-300 justify-start items-center rounded-4xl p-4 cursor-pointer hover:shadow-xl duration-150 max-md:w-10! max-md:h-10! max-md:p-0! max-md:rounded-md max-md:flex! max-md:justify-center! max-md:items-center!"}
            onClick={() => {setSearchPage(true)}}>
            <Icon type={"search"} className={"w-6 h-6 ml-2 max-md:m-0"}/>
            <h1 className="block max-md:hidden">
                محصول مورد نظر خودرا در
                <span className={"text-[#fea90c] m-2 max-md:m-0! max-md:hidden"}>اسپورت 724 </span> 
                جستجو کن
            </h1>
        </div>
    )
}