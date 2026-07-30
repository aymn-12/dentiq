import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/lib/logger';

/** Fetch with timeout — prevents indefinite blocking on slow backend */
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    return res;
  } catch (err: any) {
    if (err.name === 'AbortError') {
      throw new Error('انتهت مهلة الاتصال بالخادم. يرجى المحاولة مرة أخرى.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * GET /api/products - Proxy to backend products endpoint
 * Handles caching, error processing, and response transformation
 */
export async function GET(request: NextRequest) {
  try {
    // Extract query parameters
    const searchParams = request.nextUrl.searchParams;
    const queryParams = new URLSearchParams();

    // Forward all query parameters to backend
    for (const [key, value] of searchParams.entries()) {
      queryParams.set(key, value);
    }

    // Get backend URL from environment (security: no hardcoded URLs)
    const backendUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!backendUrl) {
      return NextResponse.json(
        { 
          error: 'API URL not configured',
          status: 500 
        },
        { status: 500 }
      );
    }
    
    const url = `${backendUrl}/products?${queryParams.toString()}`;

    logger.apiRequest('GET', url, { queryParams: Object.fromEntries(queryParams) });

    // Fetch from backend with timeout
    const response = await fetchWithTimeout(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': request.headers.get('x-forwarded-for') || '',
        'X-Real-IP': request.headers.get('x-real-ip') || '',
        'User-Agent': request.headers.get('user-agent') || 'DENTIQ-Web-Client',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    logger.apiResponse('GET', url, response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      logger.warn('Products API error response', { status: response.status, errorData });
      
      return NextResponse.json(
        { 
          error: errorData.error || errorData.message || 'فشل في تحميل المنتجات',
          status: response.status 
        },
        { status: response.status }
      );
    }

    // Return successful response
    const data = await response.json();
    logger.debug('Products API success', { productCount: data.products?.length });
    return NextResponse.json(data);

  } catch (error) {
    logger.error('API Products Error', error instanceof Error ? error : new Error(String(error)));
    return NextResponse.json(
      { 
        error: 'حدث خطأ أثناء الاتصال بالخادم',
        status: 500 
      },
      { status: 500 }
    );
  }
}