'use client';

import { useState } from 'react';
import { Tag, Select, Button, Divider } from 'antd';
import { ShoppingCartOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

import ProductGallery from './galery';
import { Mutation, ProductDetail } from '../types/productsAPI';

interface ProductDetailClientProps {
  product: ProductDetail;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState<Mutation | null>(null);

  const totalAvailableStock = Object.values(product.branches).reduce(
    (sum, branch) => sum + (branch.available || 0),
    0
  );

  const isInStock = totalAvailableStock > 0;

  const sizeOptions = product.mutations.map((mutation) => ({
    label: `سایز ${mutation.size}`,
    value: mutation.barcodeId,
    mutation,
  }));

  const handleSizeChange = (value: number) => {
    const found = product.mutations.find((m) => m.barcodeId === value);
    setSelectedSize(found || null);
  };

  const activeMutation = selectedSize || product.mutations[0];
  const originalPrice = activeMutation?.salesPrice || 0;
  const discountPrice = activeMutation?.discountPrice;
  const hasDiscount = discountPrice !== null && discountPrice < originalPrice;
  const finalPrice = hasDiscount ? discountPrice : originalPrice;

  const formatPrice = (price: number) =>
    price.toLocaleString('fa-IR') + ' تومان';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir='rtl'>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="space-y-5">
          <div className="text-sm text-[var(--text-muted)]">
            {product.categoryName} / {product.subCategoryName}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
            {product.name}
          </h1>

          <div className="flex items-center gap-2">
            {isInStock ? (
              <Tag icon={<CheckCircleOutlined />} color="success" className="!rounded-full">
                موجود در انبار
              </Tag>
            ) : (
              <Tag icon={<CloseCircleOutlined />} color="error" className="!rounded-full">
                ناموجود
              </Tag>
            )}
            <span className="text-sm text-[var(--text-muted)]">
              {totalAvailableStock} عدد موجودی
            </span>
          </div>

          {/* قیمت */}
          <div className="space-y-1">
            {hasDiscount ? (
              <>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-[var(--accent-primary)]">
                    {formatPrice(finalPrice)}
                  </span>
                  <span className="text-lg text-[var(--text-disabled)] line-through">
                    {formatPrice(originalPrice)}
                  </span>
                  <Tag color="red" className="!rounded-full">
                    {Math.round(((originalPrice - finalPrice) / originalPrice) * 100)}٪ تخفیف
                  </Tag>
                </div>
              </>
            ) : (
              <span className="text-3xl font-bold text-[var(--text-primary)]">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>

          {/* انتخاب سایز */}
          {sizeOptions.length > 0 && (
            <div>
              <div className="font-medium text-[var(--text-secondary)]">انتخاب سایز:</div>
              <Select
              className='w-full!'
                placeholder="سایز خود را انتخاب کنید"
                options={sizeOptions}
                onChange={handleSizeChange}
                size="large"
                value={activeMutation?.barcodeId}
              />
            </div>
          )}
          <Button
            type="primary"
            size="large"
            icon={<ShoppingCartOutlined />}
            disabled={!isInStock}
            className="!bg-[var(--btn-primary-bg)] !border-none !h-12 !px-8 !text-base font-medium hover:!bg-[var(--btn-primary-hover)]"
            block
          >
            افزودن به سبد خرید
          </Button>

          {/* توضیحات محصول */}
          {product.description && (
            <>
              <Divider />
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                  توضیحات محصول
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {product.description}
                </p>
              </div>
            </>
          )}

          {/* اطلاعات انبارها (اختیاری) */}
          <Divider />
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
              موجودی در شعب
            </h3>
            <div className="space-y-2 text-sm">
              {Object.entries(product.branches).map(([branchName, stock]) => (
                <div key={stock.branchCode} className="flex justify-between border-b border-[var(--border-light)] pb-1">
                  <span className="text-[var(--text-secondary)]">{branchName}</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {stock.available} عدد موجود
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}