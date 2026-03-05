export interface Profile {
  id: number;
  role: string;
  firstName: string;
  lastName: string;
  profilePicture: string | null;
  email: string;
  phone: string;
}

export interface Picture {
  id: number;
  path: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  unitPrice: number;
  width: number;
  height: number;
  lenght: number;
  pictures: Picture[];
  category: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface BagItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface Address {
  id: number;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignUpData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  profile: Profile | null;
}

export interface ShopBagState {
  items: BagItem[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
}
