export interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  tags: string[];
  coverImage: string;
  coverPublicId: string;
  pdfUrl?: string;
  previewPages?: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  stock: number;
  isFeatured: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  isActive: boolean;
  language: string;
  pages?: number;
  publishedYear?: number;
  isbn?: string;
  aiSummary?: string;
  viewCount: number;
  orderCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  _id?: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  whatsapp: string;
  country: string;
  city: string;
  address: string;
  postalCode: string;
  preferredContact: 'phone' | 'whatsapp' | 'email';
  deliveryNotes?: string;
  additionalNotes?: string;
  paymentScreenshot?: File;
  voiceNote?: File;
  referenceFile?: File;
}

export interface Order {
  _id: string;
  orderId: string;
  customer: {
    fullName: string;
    phone: string;
    whatsapp: string;
    country: string;
    city: string;
    address: string;
    postalCode: string;
    preferredContact: string;
  };
  items: {
    bookId: string;
    title: string;
    author: string;
    coverImage: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  deliveryNotes?: string;
  additionalNotes?: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  attachments: {
    paymentScreenshot?: string;
    voiceNote?: string;
    referenceFile?: string;
  };
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  publicId: string;
  linkUrl?: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
