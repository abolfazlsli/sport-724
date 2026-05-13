'use client';

import { Suspense, ComponentType, lazy } from 'react';
import { Skeleton } from 'antd';

interface LazyLoadProps {
  importPath: () => Promise<{ default: ComponentType<any> }>;
  props?: Record<string, any>;
  fallback?: React.ReactNode;
}

export default function LazyLoad({ importPath, props = {}, fallback }: LazyLoadProps) {
  const LazyComponent = lazy(importPath);

  const defaultFallback = (
    <div className="w-full p-4 bg-(--bg-surface) rounded-2xl ring-1 ring-(--btn-outline-border)">
      <Skeleton active paragraph={{ rows: 3 }} />
    </div>
  );

  return (
    <Suspense fallback={fallback || defaultFallback}>
      <LazyComponent {...props} />
    </Suspense>
  );
}