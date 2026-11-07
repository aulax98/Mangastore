// ============================================================
// TYPES — E-commerce Manga
// ============================================================

export interface Genre {
  id: string;
  slug: string;
  name: string;
  count: number;
}

export interface Author {
  id: string;
  slug: string;
  name: string;
  bio?: string;
  nationality?: string;
}

export interface Publisher {
  id: string;
  slug: string;
  name: string;
}

export interface Volume {
  id: string;
  mangaId: string;
  number: number;
  title?: string;
  price: number;
  stock: number;
  isbn?: string;
  releaseDate: string;
  isNew: boolean;
  promoPrice?: number;
  coverImage?: string | null;
}

export interface Manga {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  coverColor: string;
  coverImage?: string | null;
  genres: Genre[];
  authors: Author[];
  publisher: Publisher;
  volumes: Volume[];
  rating: number;      // 0-5
  reviewCount: number;
  isBestseller?: boolean;
  salesCount?: number;
  status: "ongoing" | "completed" | "hiatus";
  demographic: "shonen" | "seinen" | "shojo" | "josei" | "kodomomuke";
}

export interface CartItem {
  id: string;
  volumeId: string;
  mangaSlug: string;
  mangaTitle: string;
  volumeNumber: number;
  price: number;
  promoPrice?: number;
  quantity: number;
  stock: number;
  coverColor: string;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  street: string;
  complement?: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export type OrderStatus = "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export interface OrderItem {
  id: string;
  mangaTitle: string;
  volumeNumber: number;
  quantity: number;
  priceAtPurchase: number;
  coverColor: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
  trackingNumber?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

// Filtres catalogue
export interface CatalogueFilters {
  genre?: string;
  auteur?: string;
  editeur?: string;
  prixMin?: number;
  prixMax?: number;
  tri?: "nouveautes" | "prix-asc" | "prix-desc" | "note" | "popularite";
  page?: number;
  q?: string;
  promo?: boolean;
}
