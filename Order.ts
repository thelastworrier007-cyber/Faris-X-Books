import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  orderId: string;
  customer: {
    fullName: string;
    phone: string;
    whatsapp: string;
    country: string;
    city: string;
    address: string;
    postalCode: string;
    preferredContact: 'phone' | 'whatsapp' | 'email';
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
    paymentScreenshotPublicId?: string;
    voiceNote?: string;
    voiceNotePublicId?: string;
    referenceFile?: string;
    referenceFilePublicId?: string;
  };
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderId: { type: String, required: true, unique: true },
    customer: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      whatsapp: { type: String, required: true },
      country: { type: String, required: true },
      city: { type: String, required: true },
      address: { type: String, required: true },
      postalCode: { type: String, required: true },
      preferredContact: { type: String, enum: ['phone', 'whatsapp', 'email'], default: 'whatsapp' },
    },
    items: [
      {
        bookId: String,
        title: String,
        author: String,
        coverImage: String,
        price: Number,
        quantity: { type: Number, default: 1 },
      },
    ],
    totalAmount: { type: Number, required: true },
    deliveryNotes: String,
    additionalNotes: String,
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'cancelled'],
      default: 'pending',
    },
    attachments: {
      paymentScreenshot: String,
      paymentScreenshotPublicId: String,
      voiceNote: String,
      voiceNotePublicId: String,
      referenceFile: String,
      referenceFilePublicId: String,
    },
    adminNotes: String,
  },
  { timestamps: true }
);

OrderSchema.index({ orderId: 1 });
OrderSchema.index({ status: 1, createdAt: -1 });
OrderSchema.index({ 'customer.phone': 1 });

export const Order = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
