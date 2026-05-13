// Barcode interface
export interface IBarcode {
  barcodeId: number;
  color: string;              
  size: string;               
  salesPrice: number;
  discountPrice: number;
  productId: number;
  colorHex: string[];         
  mutationBarcode: string;
}

// Product interface
export interface IProduct {
  imageSrc: string;
  imageGallery: string[];
  title: string;
  price: string;              
  discountedPrice: string;    
  id: number;
  barcodes: IBarcode[];
}

export interface IPagination {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  first: boolean;
  last: boolean;
}

export interface IApiResponse {
  message: string;
  statusCode: number;
  result: IProduct[];
  refrenceId: string;
  pagination: IPagination;
}




// types/productDetail.ts
export interface Mutation {
  barcodeId: number;
  color: string;
  size: string;
  salesPrice: number;
  discountPrice: number | null;
  productId: number;
  colorHex: string[];
  mutationBarcode: string;
}

export interface BranchStock {
  branchCode: string;
  totalCount: number;
  reserved: number;
  available: number;
}

export interface ProductDetail {
  id: number;
  name: string;
  description: string;
  mutations: Mutation[];
  categoryName: string;
  categoryId: number;
  subCategoryName: string;
  subCategoryId: number;
  images: string[];
  branches: Record<string, BranchStock>;
}