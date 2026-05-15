import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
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
  pdfPublicId?: string;
  previewPages?: string[];
  rating: number;
  reviewCount: number;
  reviews: {
    name: string;
    rating: number;
    comment: string;
    createdAt: Date;
  }[];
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
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number },
    category: { type: String, required: true },
    tags: [{ type: String }],
    coverImage: { type: String, required: true },
    coverPublicId: { type: String, required: true },
    pdfUrl: { type: String },
    pdfPublicId: { type: String },
    previewPages: [{ type: String }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    reviews: [
      {
        name: String,
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    stock: { type: Number, default: 100 },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    language: { type: String, default: 'English' },
    pages: { type: Number },
    publishedYear: { type: Number },
    isbn: { type: String },
    aiSummary: { type: String },
    viewCount: { type: Number, default: 0 },
    orderCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

BookSchema.index({ title: 'text', author: 'text', description: 'text', tags: 'text' });
BookSchema.index({ category: 1, isActive: 1 });
BookSchema.index({ isFeatured: 1, isTrending: 1, isBestSeller: 1 });

export const Book = mongoose.models.Book || mongoose.model<IBook>('Book', BookSchema);
