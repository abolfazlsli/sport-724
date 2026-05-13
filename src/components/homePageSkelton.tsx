// components/HomePageSkeleton.tsx
'use client';

import { Skeleton } from 'antd';
import ProductCardSkeleton from './cartSkelton'; 

export default function HomePageSkeleton() {
  return (
    <div className="min-h-screen bg-(--bg-primary)">
      
      <div className="w-full flex justify-center items-center p-5" dir="rtl">
        
        <div className="w-[20%]">
          <Skeleton.Button active shape="default" size="large" className="!w-12 !h-10" />
        </div>

        
        <div className="w-[60%] flex justify-center">
          <Skeleton.Input active block size="large" className="!w-full max-w-md" />
        </div>

        
        <div className="w-[20%] flex justify-end items-center gap-2">
          <Skeleton.Button active shape="round" size="large" className="!w-28" />
          <Skeleton.Button active shape="circle" size="large" className="!w-10 !h-10" />
        </div>
      </div>

      
      <div className="container mx-auto px-4 py-8">
        
        <Skeleton.Input active block size="large" className="!w-64 mb-8" />

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}