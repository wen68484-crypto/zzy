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

export type OrderStatusFilter = '全部' | '待发货' | '待收货' | '交易完成' | '交易失败';
export type CartCurrencyFilter = '金元宝' | '现金' | '金元宝/现金';
export type AllCategoryFilter = '全部' | '商品' | '日化用品' | '奖励商品';

export interface IngotLedgerEntry {
  id: string;
  title: string;
  date: string;
  monthLabel: string;
  amount: number; // positive = gained, negative = spent
  balanceAfter: number;
  type: 'earned' | 'spent';
}

export interface MallOrderRecord {
  id: string;
  product: Product;
  skuName: string;
  quantity: number;
  total: number;
  status: Exclude<OrderStatusFilter, '全部'>;
  createdAt?: string;
}

export type MallSubPage =
  | 'ingotExchange'
  | 'ingotRecords'
  | 'allCategories'
  | 'favorites'
  | 'orders'
  | 'confirmOrder'
  | 'addressList'
  | 'addressForm'
  | null;

