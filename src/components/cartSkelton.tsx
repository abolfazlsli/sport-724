// components/ProductCardSkeleton.tsx
import { Card, Skeleton, ConfigProvider } from 'antd';

const { Meta } = Card;

export default function ProductCardSkeleton() {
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
        className="w-full h-full flex flex-col transition-all duration-300 bg-(--bg-surface)! ring-1 ring-(--btn-outline-border)! p-2!"
        cover={
          <div className="relative aspect-square overflow-hidden bg-(--bg-surface) rounded-t-2xl">
            <Skeleton.Image
              active
              className="!w-full !h-full [&_.ant-skeleton-image]:!w-full [&_.ant-skeleton-image]:!h-full"
            />
          </div>
        }
        actions={[
          <div key="actions" className="w-full flex justify-center items-center flex-col">
            <Skeleton.Button
              active
              block
              size="large"
              className="!w-full !rounded-full"
              style={{ height: 40 }}
            />
            <div className="mt-5 w-full">
              <Skeleton.Button
                active
                block
                size="large"
                className="!w-full !rounded-full"
                style={{ height: 40 }}
              />
            </div>
          </div>,
        ]}
      >
        <Meta
          title={
            <Skeleton.Input
              active
              size="small"
              className="!w-full"
              style={{ height: 24, marginBottom: 8 }}
            />
          }
          description={
            <div className="flex flex-col gap-2 mt-2">
              <Skeleton active />
            </div>
          }
        />
      </Card>
    </ConfigProvider>
  );
}