import { Product, Collection, Cart, ProductSortKey, ProductCollectionSortKey } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// CSRF Token utilities
let csrfToken: string | null = null;
let csrfTokenExpiry: number | null = null;

const getCSRFToken = async (token?: string): Promise<string> => {
  // If we have a valid token, return it
  if (csrfToken && csrfTokenExpiry && Date.now() < csrfTokenExpiry) {
    // We've already checked that csrfToken exists, so we can safely assert it's a string
    return csrfToken as string;
  }

  // Otherwise fetch a new one from the backend
  const headers: any = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'X-Client-Type': 'web-app'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/csrf-token`, {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || 'Failed to get CSRF token');
  }

  const data = await response.json();
  if (!data.csrfToken || typeof data.csrfToken !== 'string') {
    throw new Error('Invalid CSRF token received from server');
  }

  csrfToken = data.csrfToken;
  // Set expiry to 23 hours (1 hour before the 24-hour server-side expiry)
  csrfTokenExpiry = Date.now() + (23 * 60 * 60 * 1000);

  // We've already validated that data.csrfToken is a string
  return data.csrfToken;
};

// Security utilities
const validateInput = (input: any, type: 'string' | 'number' | 'email' | 'url' | 'uuid' | 'boolean' | 'array'): boolean => {
  if (input === null || input === undefined) return false;

  switch (type) {
    case 'string':
      return typeof input === 'string' && input.length <= 1000 && !/<script/i.test(input);
    case 'number':
      return typeof input === 'number' && !isNaN(input) && isFinite(input);
    case 'email':
      const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
      return typeof input === 'string' && emailRegex.test(input) && input.length <= 254;
    case 'url':
      try {
        new URL(input);
        return true;
      } catch {
        return false;
      }
    case 'uuid':
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      return typeof input === 'string' && uuidRegex.test(input);
    case 'boolean':
      return typeof input === 'boolean';
    case 'array':
      return Array.isArray(input);
    default:
      return true;
  }
};

const sanitizeInput = (input: any): any => {
  if (typeof input === 'string') {
    // Remove potential script tags and dangerous characters
    return input
      .replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, "")
      .replace(/<iframe\b[^>]*>([\s\S]*?)<\/iframe>/gi, "")
      .replace(/<object\b[^>]*>([\s\S]*?)<\/object>/gi, "")
      .replace(/<embed\b[^>]*>/gi, "")
      .replace(/<form\b[^>]*>([\s\S]*?)<\/form>/gi, "")
      .replace(/javascript:/gi, "")
      .replace(/vbscript:/gi, "")
      .replace(/data:/gi, "")
      .replace(/on\w+\s*=/gi, "")
      .replace(/[<>'"]/g, (char) => {
        const chars: Record<string, string> = {
          '<': '&lt;',
          '>': '&gt;',
          "'": '&#39;',
          '"': '&quot;'
        };
        return chars[char] || char;
      });
  } else if (Array.isArray(input)) {
    return input.map(sanitizeInput);
  } else if (typeof input === 'object' && input !== null) {
    const sanitizedObj: any = {};
    for (const key in input) {
      if (input.hasOwnProperty(key)) {
        sanitizedObj[sanitizeInput(key)] = sanitizeInput(input[key]);
      }
    }
    return sanitizedObj;
  }
  return input;
};

// Mock data for development
const mockProducts: Product[] = [
  {
    id: '1',
    handle: 'luxury-apartment-bangalore',
    title: 'Luxury 3BHK Apartment in Indiranagar',
    description: 'Experience premium living in the heart of Bangalore. This fully furnished 3BHK apartment offers modern amenities, spacious rooms, and a stunning view of the city. Perfect for families and working professionals.',
    currencyCode: 'INR',
    priceRange: {
      minVariantPrice: { amount: '45000', currencyCode: 'INR' },
      maxVariantPrice: { amount: '45000', currencyCode: 'INR' }
    },
    images: [
      { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Living Room', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Bedroom', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Kitchen', width: 2340, height: 1560 }
    ],
    options: [],
    variants: [],
    availableForSale: true,
    seo: { title: 'Luxury 3BHK Apartment in Indiranagar', description: 'Fully furnished 3BHK apartment for rent in Indiranagar, Bangalore.' },
    tags: ['Apartment', '3BHK', 'Furnished', 'Indiranagar'],
    contactNumber: '+91 98765 43210'
  },
  {
    id: '2',
    handle: 'cozy-studio-koramangala',
    title: 'Cozy Studio Apartment in Koramangala',
    description: 'A charming studio apartment located in the vibrant neighborhood of Koramangala. Ideal for singles or couples, this space comes with a kitchenette, attached bath, and high-speed internet.',
    currencyCode: 'INR',
    priceRange: {
      minVariantPrice: { amount: '18000', currencyCode: 'INR' },
      maxVariantPrice: { amount: '18000', currencyCode: 'INR' }
    },
    images: [
      { url: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Studio Room', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Interiors', width: 2340, height: 1560 }
    ],
    options: [],
    variants: [],
    availableForSale: true,
    seo: { title: 'Cozy Studio Apartment in Koramangala', description: 'Affordable studio apartment for rent in Koramangala, Bangalore.' },
    tags: ['Studio', '1RK', 'Koramangala', 'Bachelor'],
    contactNumber: '+91 98765 43211'
  },
  {
    id: '3',
    handle: 'spacious-villa-whitefield',
    title: 'Spacious 4BHK Villa in Whitefield',
    description: 'Live in luxury with this expansive 4BHK villa in Whitefield. Features a private garden, home theater, and servant quarters. Located in a gated community with 24/7 security.',
    currencyCode: 'INR',
    priceRange: {
      minVariantPrice: { amount: '85000', currencyCode: 'INR' },
      maxVariantPrice: { amount: '85000', currencyCode: 'INR' }
    },
    images: [
      { url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Villa Exterior', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Living Area', width: 2340, height: 1560 }
    ],
    options: [],
    variants: [],
    availableForSale: true,
    seo: { title: 'Spacious 4BHK Villa in Whitefield', description: 'Luxury 4BHK villa for rent in Whitefield, Bangalore.' },
    tags: ['Villa', '4BHK', 'Whitefield', 'Luxury'],
    contactNumber: '+91 98765 43212'
  },
  {
    id: '4',
    handle: 'modern-pg-electronic-city',
    title: 'Modern PG for Gents in Electronic City',
    description: 'Well-maintained PG accommodation for men in Electronic City. Includes 3 times food, WiFi, housekeeping, and washing machine. Close to major IT parks.',
    currencyCode: 'INR',
    priceRange: {
      minVariantPrice: { amount: '8000', currencyCode: 'INR' },
      maxVariantPrice: { amount: '12000', currencyCode: 'INR' }
    },
    images: [
      { url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'PG Room', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Common Area', width: 2340, height: 1560 }
    ],
    options: [],
    variants: [],
    availableForSale: true,
    seo: { title: 'Modern PG for Gents in Electronic City', description: 'PG for gents in Electronic City with food and amenities.' },
    tags: ['PG', 'Gents', 'Electronic City', 'Budget'],
    contactNumber: '+91 98765 43213'
  },
  {
    id: '5',
    handle: 'ladies-pg-hsr-layout',
    title: 'Premium Ladies PG in HSR Layout',
    description: 'Safe and secure PG for ladies in HSR Layout. Offers single and double sharing rooms with attached bathrooms. CCTV surveillance and biometric entry.',
    currencyCode: 'INR',
    priceRange: {
      minVariantPrice: { amount: '10000', currencyCode: 'INR' },
      maxVariantPrice: { amount: '15000', currencyCode: 'INR' }
    },
    images: [
      { url: 'https://images.unsplash.com/photo-1628592102751-ba83b0314276?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Ladies PG Room', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1522771753035-a0a1f66cd459?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Dining Area', width: 2340, height: 1560 }
    ],
    options: [],
    variants: [],
    availableForSale: true,
    seo: { title: 'Premium Ladies PG in HSR Layout', description: 'Safe ladies PG in HSR Layout with modern amenities.' },
    tags: ['PG', 'Ladies', 'HSR Layout', 'Safe'],
    contactNumber: '+91 98765 43214'
  },
  {
    id: '6',
    handle: '2bhk-flat-marathahalli',
    title: 'Affordable 2BHK Flat in Marathahalli',
    description: 'Semi-furnished 2BHK flat available for rent in Marathahalli. Good connectivity to Outer Ring Road and Whitefield. 24 hours water supply.',
    currencyCode: 'INR',
    priceRange: {
      minVariantPrice: { amount: '22000', currencyCode: 'INR' },
      maxVariantPrice: { amount: '22000', currencyCode: 'INR' }
    },
    images: [
      { url: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Flat Interior', width: 2340, height: 1560 },
      { url: 'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80', altText: 'Kitchen', width: 2340, height: 1560 }
    ],
    options: [],
    variants: [],
    availableForSale: true,
    seo: { title: 'Affordable 2BHK Flat in Marathahalli', description: '2BHK flat for rent in Marathahalli, Bangalore.' },
    tags: ['Flat', '2BHK', 'Marathahalli', 'Family'],
    contactNumber: '+91 98765 43215'
  }
];

const mockCollections: Collection[] = [
  {
    id: 'c1',
    handle: 'apartments',
    title: 'Apartments',
    description: 'Explore a wide range of apartments for rent in Bangalore.',
    seo: { title: 'Apartments for Rent', description: 'Find the best apartments in Bangalore.' },
    path: '/collections/apartments'
  },
  {
    id: 'c2',
    handle: 'pgs',
    title: 'PGs & Hostels',
    description: 'Affordable and comfortable PGs and hostels for students and professionals.',
    seo: { title: 'PGs and Hostels', description: 'Best PGs and hostels in Bangalore.' },
    path: '/collections/pgs'
  },
  {
    id: 'c3',
    handle: 'villas',
    title: 'Villas',
    description: 'Luxury villas for those who prefer a premium lifestyle.',
    seo: { title: 'Luxury Villas', description: 'Rent luxury villas in Bangalore.' },
    path: '/collections/villas'
  }
];

export async function getProducts(params?: {
  sortKey?: ProductSortKey;
  reverse?: boolean;
  query?: string;
  limit?: number;
  minPrice?: string;
  maxPrice?: string;
  location?: string;
  propertyType?: string;
  amenities?: string[];
}): Promise<Product[]> {
  // Return mock data directly for demo mode
  // Return mock data directly for demo mode
  // Force rebuild
  return mockProducts;
  /*

  /*
  try {
    // Validate parameters
    if (params?.query && !validateInput(params.query, 'string')) {
      throw new Error("Security Alert: Invalid query parameter");
    }
    // ... (rest of validation)
    
    // Sanitize and validate inputs
    const sanitizedParams = {
      ...params,
      query: params?.query ? sanitizeInput(params.query) : undefined,
      limit: params?.limit ? Math.min(Math.max(params.limit, 1), 1000) : undefined, // Limit range
      minPrice: params?.minPrice ? sanitizeInput(params.minPrice) : undefined,
      maxPrice: params?.maxPrice ? sanitizeInput(params.maxPrice) : undefined,
      location: params?.location ? sanitizeInput(params.location) : undefined,
      propertyType: params?.propertyType ? sanitizeInput(params.propertyType) : undefined,
      amenities: params?.amenities ? params.amenities.map(sanitizeInput) : undefined
    };

    const isPost = sanitizedParams && Object.keys(sanitizedParams).length > 0;
    const response = await fetch(`${API_URL}/products`, {
      method: isPost ? 'POST' : 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Add security headers
        'X-Requested-With': 'XMLHttpRequest',
        'X-Client-Type': 'web-app'
      },
      body: isPost ? JSON.stringify(sanitizedParams) : undefined,
      next: { revalidate: 300 } // Cache for 5 minutes
    });

    if (!response.ok) {
      // Check if it's a security error
      if (response.status === 400 || response.status === 403) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Security error:', errorData);
        throw new Error(errorData.message || 'Security validation failed');
      }
      return mockProducts;
    }
    return await response.json();
  } catch (error) {
    console.error('API error:', error);
    return mockProducts;
  }
  */
}

export async function getProduct(handle: string): Promise<Product | null> {
  return mockProducts.find(p => p.handle === handle) || null;
  /*
  // Validate handle parameter
  if (!handle || !validateInput(handle, 'string') || handle.length > 200) {
    console.error("Security Alert: Invalid handle parameter");
    return null;
  }

  try {
    const sanitizedHandle = sanitizeInput(handle);
    const response = await fetch(`${API_URL}/products/${sanitizedHandle}`, {
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'X-Client-Type': 'web-app'
      },
      next: { revalidate: 300 }
    });
    if (!response.ok) return mockProducts.find(p => p.handle === handle) || null;
    return await response.json();
  } catch {
    return mockProducts.find(p => p.handle === handle) || null;
  }
  */
}

export async function getUserProducts(userId: string): Promise<Product[]> {
  try {
    const response = await fetch(`${API_URL}/products/user/${userId}`, {
      cache: 'no-store' // User data should be fresh
    });
    if (!response.ok) return [];
    return await response.json();
  } catch {
    return [];
  }
}

export async function getCollections(): Promise<Collection[]> {
  return mockCollections;
  /*
  try {
    const response = await fetch(`${API_URL}/collections`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error('Failed to fetch collections:', {
        status: response.status,
        statusText: response.statusText,
        url: response.url
      });
      return mockCollections;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching collections:', error);
    return mockCollections;
  }
  */
}

export async function getCollection(handle: string): Promise<Collection | null> {
  return mockCollections.find(c => c.handle === handle) || null;
  /*
  try {
    const response = await fetch(`${API_URL}/collections/${handle}`, {
      next: { revalidate: 3600 }
    });
    if (!response.ok) return mockCollections.find(c => c.handle === handle) || null;
    return await response.json();
  } catch {
    return mockCollections.find(c => c.handle === handle) || null;
  }
  */
}

export async function getCollectionProducts(params: {
  collection: string;
  sortKey?: ProductCollectionSortKey;
  reverse?: boolean;
  query?: string;
}): Promise<Product[]> {
  try {
    const response = await fetch(`${API_URL}/collections/${params.collection}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      next: { revalidate: 300 }
    });
    if (!response.ok) return mockProducts;
    return await response.json();
  } catch {
    return mockProducts;
  }
}

export async function getCart(cartId: string): Promise<Cart | null> {
  try {
    const response = await fetch(`${API_URL}/cart/${cartId}`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function createCart(): Promise<Cart> {
  const response = await fetch(`${API_URL}/cart`, { method: 'POST' });
  return await response.json();
}

export async function addToCart(cartId: string, lines: Array<{ merchandiseId: string; quantity: number }>): Promise<Cart> {
  const response = await fetch(`${API_URL}/cart/${cartId}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lines }),
  });
  return await response.json();
}

export async function updateCart(cartId: string, lines: Array<{ id: string; merchandiseId: string; quantity: number }>): Promise<Cart> {
  const response = await fetch(`${API_URL}/cart/${cartId}/items`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lines }),
  });
  return await response.json();
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const response = await fetch(`${API_URL}/cart/${cartId}/items`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lineIds }),
  });
  return await response.json();
}

export async function createProduct(data: any, token?: string): Promise<Product> {
  // Validate input data
  if (!data.title || !validateInput(data.title, 'string') || data.title.length < 3 || data.title.length > 200) {
    throw new Error("Security Alert: Invalid title parameter");
  }

  if (!data.description || !validateInput(data.description, 'string') || data.description.length > 5000) {
    throw new Error("Security Alert: Invalid description parameter");
  }

  if (!data.price || !validateInput(parseFloat(data.price), 'number') || parseFloat(data.price) <= 0) {
    throw new Error("Security Alert: Invalid price parameter");
  }

  if (!data.address || !validateInput(data.address, 'string') || data.address.length > 500) {
    throw new Error("Security Alert: Invalid address parameter");
  }

  if (!data.location || !validateInput(data.location, 'string') || data.location.length > 200) {
    throw new Error("Security Alert: Invalid location parameter");
  }

  if (!data.type || !['PG', 'Flat', 'Room', 'Hostel'].includes(data.type)) {
    throw new Error("Security Alert: Invalid property type parameter");
  }

  // Validate images array (support both old imageUrl and new images array)
  const images = data.images || (data.imageUrl ? [data.imageUrl] : []);
  if (!images.length || !images.every((url: string) => validateInput(url, 'url'))) {
    throw new Error("Security Alert: Invalid image URL parameter");
  }

  if (!data.contactNumber || !validateInput(data.contactNumber, 'string') || data.contactNumber.length > 20) {
    throw new Error("Security Alert: Invalid contact number parameter");
  }

  // Sanitize data
  const sanitizedData = {
    ...data,
    title: sanitizeInput(data.title),
    description: sanitizeInput(data.description),
    address: sanitizeInput(data.address),
    location: sanitizeInput(data.location),
    type: sanitizeInput(data.type),
    images: images.map((url: string) => sanitizeInput(url)),
    contactNumber: sanitizeInput(data.contactNumber)
  };
  delete sanitizedData.imageUrl;

  // Get CSRF token
  const csrf = await getCSRFToken(token);

  const headers: any = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'X-Client-Type': 'web-app',
    'X-CSRF-Token': csrf
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/products/create`, {
    method: 'POST',
    headers,
    body: JSON.stringify(sanitizedData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 400 || response.status === 403) {
      console.error('Security validation failed:', errorData);
      throw new Error(errorData.message || errorData.error || 'Security validation failed');
    }
    throw new Error(errorData.message || errorData.error || 'Failed to create property');
  }

  return await response.json();
}

export async function updateProduct(id: string, data: any, token?: string): Promise<Product> {
  // Validate ID parameter
  if (!id || !validateInput(id, 'string') || id.length > 100) {
    throw new Error("Security Alert: Invalid ID parameter");
  }

  // Validate input data (same as createProduct)
  if (!data.title || !validateInput(data.title, 'string') || data.title.length < 3 || data.title.length > 200) {
    throw new Error("Security Alert: Invalid title parameter");
  }

  if (!data.description || !validateInput(data.description, 'string') || data.description.length > 5000) {
    throw new Error("Security Alert: Invalid description parameter");
  }

  if (!data.price || !validateInput(parseFloat(data.price), 'number') || parseFloat(data.price) <= 0) {
    throw new Error("Security Alert: Invalid price parameter");
  }

  if (!data.address || !validateInput(data.address, 'string') || data.address.length > 500) {
    throw new Error("Security Alert: Invalid address parameter");
  }

  if (!data.location || !validateInput(data.location, 'string') || data.location.length > 200) {
    throw new Error("Security Alert: Invalid location parameter");
  }

  if (!data.type || !['PG', 'Flat', 'Room', 'Hostel'].includes(data.type)) {
    throw new Error("Security Alert: Invalid property type parameter");
  }

  // Validate images array (support both old imageUrl and new images array)
  const images = data.images || (data.imageUrl ? [data.imageUrl] : []);
  if (!images.length || !images.every((url: string) => validateInput(url, 'url'))) {
    throw new Error("Security Alert: Invalid image URL parameter");
  }

  if (!data.contactNumber || !validateInput(data.contactNumber, 'string') || data.contactNumber.length > 20) {
    throw new Error("Security Alert: Invalid contact number parameter");
  }

  // Sanitize data
  const sanitizedData = {
    ...data,
    title: sanitizeInput(data.title),
    description: sanitizeInput(data.description),
    address: sanitizeInput(data.address),
    location: sanitizeInput(data.location),
    type: sanitizeInput(data.type),
    images: images.map((url: string) => sanitizeInput(url)),
    contactNumber: sanitizeInput(data.contactNumber)
  };
  delete sanitizedData.imageUrl;

  // Get CSRF token
  const csrf = await getCSRFToken(token);

  const headers: any = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'X-Client-Type': 'web-app',
    'X-CSRF-Token': csrf
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const sanitizedId = sanitizeInput(id);
  const response = await fetch(`${API_URL}/products/${sanitizedId}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(sanitizedData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 400 || response.status === 403) {
      console.error('Security validation failed:', errorData);
      throw new Error(errorData.message || errorData.error || 'Security validation failed');
    }
    throw new Error(errorData.message || errorData.error || 'Failed to update property');
  }

  return await response.json();
}

export async function deleteProduct(id: string, token?: string): Promise<{ success: boolean }> {
  // Validate ID parameter
  if (!id || !validateInput(id, 'string') || id.length > 100) {
    throw new Error("Security Alert: Invalid ID parameter");
  }

  // Get CSRF token
  const csrf = await getCSRFToken(token);

  const headers: any = {
    'X-Requested-With': 'XMLHttpRequest',
    'X-Client-Type': 'web-app',
    'X-CSRF-Token': csrf
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const sanitizedId = sanitizeInput(id);
  const response = await fetch(`${API_URL}/products/${sanitizedId}`, {
    method: 'DELETE',
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 400 || response.status === 403) {
      console.error('Security validation failed:', errorData);
      throw new Error(errorData.message || errorData.error || 'Security validation failed');
    }
    throw new Error(errorData.message || errorData.error || 'Failed to delete property');
  }

  return await response.json();
}

export async function checkIsAdmin(userId: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/admin/check/${userId}`);
    const data = await response.json();
    return data.isAdmin || false;
  } catch {
    return false;
  }
}

export async function adminDeleteProduct(id: string, adminUserId: string): Promise<{ success: boolean }> {
  const response = await fetch(`${API_URL}/admin/products/${id}`, {
    method: 'DELETE',
    headers: {
      'x-admin-user-id': adminUserId,
    },
  });
  return await response.json();
}

export async function getAdminStats(): Promise<{ total: number; active: number; users: number }> {
  try {
    const response = await fetch(`${API_URL}/admin/stats`);
    if (!response.ok) return { total: 0, active: 0, users: 0 };
    return await response.json();
  } catch {
    return { total: 0, active: 0, users: 0 };
  }
}

export async function getAdminProducts(page: number = 1, limit: number = 10, search: string = '', status: string = 'all'): Promise<{ products: Product[]; total: number; page: number; limit: number }> {
  try {
    const response = await fetch(`${API_URL}/admin/products?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&status=${status}`);
    if (!response.ok) return { products: [], total: 0, page, limit };
    return await response.json();
  } catch {
    return { products: [], total: 0, page, limit };
  }
}

export async function updateProductStatus(id: string, availableForSale: boolean, adminUserId: string): Promise<Product | null> {
  try {
    const response = await fetch(`${API_URL}/admin/products/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-user-id': adminUserId,
      },
      body: JSON.stringify({ availableForSale }),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function getAdminUsers(page: number = 1, limit: number = 10): Promise<{ users: { userId: string; contactNumber: string; totalProperties: number; activeProperties: number }[]; total: number; page: number; limit: number }> {
  try {
    const response = await fetch(`${API_URL}/admin/users?page=${page}&limit=${limit}`);
    if (!response.ok) return { users: [], total: 0, page, limit };
    return await response.json();
  } catch {
    return { users: [], total: 0, page, limit };
  }
}
