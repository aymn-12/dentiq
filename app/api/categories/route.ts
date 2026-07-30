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
 * GET /api/categories - Proxy to backend categories endpoint
 */
export async function GET() {
  try {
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
    
    const url = `${backendUrl}/categories`;

    logger.apiRequest('GET', url);

    const response = await fetchWithTimeout(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'DENTIQ-Web-Client',
      },
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    logger.apiResponse('GET', url, response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      logger.warn('Categories API error response', { status: response.status, errorData });
      
      return NextResponse.json(
        { 
          error: errorData.error || errorData.message || 'فشل في تحميل التصنيفات',
          status: response.status 
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    logger.debug('Categories API success', { categoryCount: data.length });
    return NextResponse.json(data);

  } catch (error) {
    logger.error('API Categories Error', error instanceof Error ? error : new Error(String(error)));
    return NextResponse.json(
      { 
        error: 'حدث خطأ أثناء الاتصال بالخادم',
        status: 500 
      },
      { status: 500 }
    );
  }
}