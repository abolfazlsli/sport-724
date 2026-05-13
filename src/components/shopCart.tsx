// components/ProductCard.tsx
'use client';

import { Card, Button, Tag, Tooltip, ConfigProvider, Skeleton } from 'antd';
import { EyeFilled, ShoppingCartOutlined } from '@ant-design/icons';
import {Image} from 'antd';
import { useState } from 'react';
import { IProduct } from '../types/productsAPI'; 
import { BaseUrl } from '../services/network';
import Link from 'next/link';

const { Meta } = Card;

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const originalPrice = parseFloat(product.price);
  const discounted = parseFloat(product.discountedPrice);
  const discountPercent = Math.round(((originalPrice - discounted) / originalPrice) * 100);
  const hasDiscount = discountPercent > 0;

  const uniqueColors = product.barcodes
    .map(b => ({ name: b.color, hex: b.colorHex?.[0] || '#ccc' }))
    .filter((color, index, self) => color.name && self.findIndex(c => c.name === color.name) === index);

  const sizes = product.barcodes
    .map(b => b.size)
    .filter((size, index, self) => size && self.indexOf(size) === index);

  const formatPrice = (price: number) => price.toLocaleString() + ' تومان';

  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadius: 16,
          colorPrimary: '#3b82f6',
        },
      }}
    >
      <Card
        hoverable
        classNames={{
            actions :"bg-(--bg-surface)! p-5!"
        }}
        className="w-full h-full flex flex-col transition-all duration-300 bg-(--bg-surface)! ring-1 ring-(--btn-outline-border)! p-2!"
        cover={
          <div className="relative aspect-square overflow-hidden bg-(--bg-surface) rounded-t-2xl">
            {!imgError ? (
              <Image
                src={`${BaseUrl}${product.imageSrc}`}
                alt={product.title}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                onError={() => setImgError(true)}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm ring-1 ring-(--btn-outline-border)!">
                <Skeleton.Image />
              </div>
            )}
            {hasDiscount && (
              <div className="absolute top-3 left-3 z-10">
                <Tag color="red" className="text-sm font-bold px-2 py-0.5 rounded-full">
                  {discountPercent}٪ تخفیف
                </Tag>
              </div>
            )}
          </div>
        }
        actions={[
            <div className='w-full flex justify-center items-center flex-col'>
            
                <Button
                    key="add-to-cart"
                    type="primary"
                    icon={<ShoppingCartOutlined />}
                    className="w-full !rounded-full !font-medium"
                    size="large"
                >
                    افزودن به سبد خرید
                </Button>
                <Link href={`/product/${product.id}`}>
                  <Button
                    key="add-to-cart"
                    type="link"
                    icon={<EyeFilled />}
                    className="w-full !rounded-full !font-medium mt-5"
                    size="large"
                >
                    مشاهده محصول
                </Button>
              </Link>
          </div>,
        ]}
      >
        <Meta
          title={
            <h3 className="text-base font-semibold line-clamp-2 min-h-[3rem] text-(--text-primary)">
              {product.title}
            </h3>
          }
          description={
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xl font-bold text-(--accent-success)">
                  {formatPrice(discounted)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-(--accent-error)! line-through">
                    {formatPrice(originalPrice)}
                  </span>
                )}
              </div>
              {uniqueColors.length > 0 && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">رنگ‌ها:</span>
                  <div className="flex gap-1 flex-wrap">
                    {uniqueColors.slice(0, 4).map((color, idx) => (
                      <Tooltip title={color.name} key={idx}>
                        <div
                          className="w-6 h-6 rounded-full border border-gray-300 dark:border-gray-600 shadow-sm cursor-pointer"
                          style={{ backgroundColor: color.hex }}
                        />
                      </Tooltip>
                    ))}
                    {uniqueColors.length > 4 && (
                      <span className="text-xs text-gray-500">+{uniqueColors.length - 4}</span>
                    )}
                  </div>
                </div>
              )}
              {sizes.length > 0 && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">سایز:</span>
                  <div className="flex flex-wrap gap-1">
                    {sizes.slice(0, 3).map(size => (
                      <Tag key={size} className="!m-0 !rounded-full !text-xs">
                        {size}
                      </Tag>
                    ))}
                    {sizes.length > 3 && (
                      <span className="text-xs text-gray-500">+{sizes.length - 3}</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          }
        />
      </Card>
    </ConfigProvider>
  );
}