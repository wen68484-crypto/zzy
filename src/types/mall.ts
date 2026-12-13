export interface ProductSku {
  id: string;
  name: string;
  price: number;
  stock: number;
  packageType: string; // e.g. "散片样品", "卷带 500PCS", "托盘 250PCS"
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: 'processor' | 'devboard' | 'sensor' | 'power' | 'module';
  categoryLabel: string;
  mallGroup?: '日化护肤' | '轻奢百货' | '智能科技' | '元宝兑换';
  subCategory?: string;
  ingotPrice?: number;
  price: number;
  originalPrice: number;
  image: string;
  architecture: 'ARM' | 'RISC-V' | 'X86' | 'NPU' | 'Mixed';
  processNode: string; // e.g. "3nm", "7nm", "12nm", "28nm"
  stock: number;
  salesCount: number;
  rating: number;
  isFlashSale?: boolean;
  flashSaleStockPct?: number;
  tags: string[];
  specs: {
    coreCount?: string;
    clockSpeed?: string;
    tdp?: string;
    interface?: string;
    operatingTemp?: string;
    package?: string;
  };
  skus: ProductSku[];
  description: string;
}

export interface CartItem {
  id: string; // cart item unique id
  product: Product;
  sku: ProductSku;
  quantity: number;
  selected: boolean;
}

export interface ShippingAddress {
  id: string;
  receiver: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
  companyName?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending_payment' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  statusLabel: string;
  createTime: string;
  trackingNumber?: string;
  paymentMethod: 'wechat' | 'alipay' | 'bank_wire' | 'credit_line';
  shippingAddress: ShippingAddress;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  avatar: string;
  vipTier: string;
  companyName: string;
  creditLimit: number;
  points: number;
  couponsCount: number;
}
