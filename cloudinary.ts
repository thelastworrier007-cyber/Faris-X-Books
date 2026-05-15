import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'faris',
  api_key: process.env.CLOUDINARY_API_KEY || '322631548149663',
  api_secret: process.env.CLOUDINARY_API_SECRET || '3QQLgVlGYPp4C78Hm6YOaX-fYps',
  secure: true,
});

export default cloudinary;

export async function uploadToCloudinary(
  file: string,
  folder: string,
  resourceType: 'image' | 'video' | 'raw' | 'auto' = 'auto'
): Promise<{ url: string; publicId: string }> {
  const result = await cloudinary.uploader.upload(file, {
    folder: `nexus-books/${folder}`,
    resource_type: resourceType,
    quality: 'auto',
    fetch_format: 'auto',
  });
  return { url: result.secure_url, publicId: result.public_id };
}

export async function deleteFromCloudinary(publicId: string, resourceType: 'image' | 'video' | 'raw' = 'image') {
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}
