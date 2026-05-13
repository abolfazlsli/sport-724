'use client';

import {Image} from 'antd';
import { useState } from 'react';
import { Modal } from 'antd';
import { BaseUrl } from '../services/network';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square bg-[var(--bg-surface-secondary)] rounded-2xl flex items-center justify-center text-[var(--text-muted)]">
        بدون تصویر
      </div>
    );
  }

  const mainImage = images[0];

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--bg-surface-secondary)] cursor-pointer"
      >
        <Image
          src={`${BaseUrl}${mainImage}`}
          alt={productName}
          className="object-cover hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-[var(--accent-primary)] transition-all"
            >
              <Image
                src={img}
                alt={`${productName} - تصویر ${idx + 1}`}
                
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}