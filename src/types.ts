export interface Product {
  id: string;
  name: string;
  price: number;
  category: "HOODIE" | "CAPS & BAGS" | "OUTWEARS" | "SHOES" | "POPULAR";
  targetAudience?: "MEN" | "WOMEN" | "CHILDREN" | "UNISEX";
  image: string;
  alt?: string;
  bgColor?: string;
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  tag?: string;
  sku: string;
  slug?: string;
  collection?: string;
  stock?: Record<string, number>;
  images?: string[];
  materials?: string[];
  measurements?: string[];
  care?: string[];
  fit?: string;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface MockOrder {
  id: string;
  date: string;
  status:
    "Awaiting Payment" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  total: number;
  items: number;
  customer: string;
}
