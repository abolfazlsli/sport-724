import { Header } from "@/src/components/header";
import HomePageSkeleton from "@/src/components/homePageSkelton";
import dynamic from "next/dynamic";
import React, { Suspense } from "react";



export default function RootLayout ({children} : {children : React.ReactNode}) {
    return (
        <>
        
            <Header />
            {children}

        </>
    )
}