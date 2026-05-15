import mongoose, { Schema, Document } from 'mongoose';

export interface IBanner extends Document {
  title: string;
  subtitle?: string;
  imageUrl: string;
  publicId: string;
  linkUrl?: string;
  isActive: boolean;
  order: number;
  createdAt: Date;
}

const BannerSchema = new Schema<IBanner>(
  {
    title: { type: String, required: true },
    subtitle: String,
    imageUrl: { type: String, required: true },
    publicId: { type: String, required: true },
    linkUrl: String,
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Banner = mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);

// Site Settings
export interface ISettings extends Document {
  siteName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  contactWhatsapp: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  shippingInfo: string;
  returnPolicy: string;
  adminPasswordHash: string;
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettings>(
  {
    siteName: { type: String, default: 'NEXUS BOOKS' },
    tagline: { type: String, default: 'The Future of Reading' },
    heroTitle: { type: String, default: 'Explore the Cosmos of Knowledge' },
    heroSubtitle: { type: String, default: 'Discover extraordinary books from across dimensions' },
    contactEmail: { type: String, default: 'admin@nexusbooks.com' },
    contactPhone: { type: String, default: '+1234567890' },
    contactWhatsapp: { type: String, default: '+1234567890' },
    socialLinks: {
      facebook: String,
      instagram: String,
      twitter: String,
      youtube: String,
    },
    shippingInfo: { type: String, default: 'Ships within 3-5 business days' },
    returnPolicy: { type: String, default: '30-day return policy' },
    adminPasswordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const Settings = mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
