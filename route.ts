import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Book } from '@/lib/models/Book';

export async function GET() {
  try {
    await connectDB();
    const books = await Book.find({ isActive: true }).select('_id updatedAt').lean();
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://your-app.railway.app';

    const staticPages = ['', '/books'];
    const bookPages = books.map((b) => `/books/${b._id}`);
    const allPages = [...staticPages, ...bookPages];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map((page) => `  <url>
    <loc>${baseUrl}${page}</loc>
    <changefreq>${page === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${page === '' ? '1.0' : page.startsWith('/books/') ? '0.8' : '0.9'}</priority>
  </url>`).join('\n')}
</urlset>`;

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}
