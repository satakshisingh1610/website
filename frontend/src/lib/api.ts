/**
 * API utility for making HTTP requests to the Express backend
 * 
 * This utility automatically uses the correct API base URL based on the environment:
 * - Development: Uses relative URLs (same origin) or VITE_API_URL if set
 * - Production: Uses VITE_API_URL environment variable
 * 
 * Usage:
 *   import { apiClient } from '@/lib/api';
 *   const response = await apiClient.get('/api/ping');
 */

const getApiBaseUrl = (): string => {
  // In production, use VITE_API_URL if set (e.g., your deployed backend URL)
  // In development, use relative URLs or localhost
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // Development: use relative URLs (same origin as frontend)
  // This works when frontend and backend are on the same server
  if (import.meta.env.DEV) {
    return ''; // Empty string means relative URLs
  }

  // Production fallback: if no VITE_API_URL is set, assume same origin
  // For Netlify/Vercel with serverless functions, this works
  return '';
};

export const API_BASE_URL = getApiBaseUrl();

/**
 * API client with helper methods for common HTTP operations
 */
export const apiClient = {
  /**
   * Make a GET request
   */
  async get<T = any>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
      const response = await fetch(url, {
        ...options,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText} (${response.status})`);
      }

      return response.json();
    } catch (error: any) {
      // Handle network errors (CORS, connection refused, etc.)
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        const errorMessage = `Failed to connect to API at ${url}. ` +
          `Check if the backend is running and CORS is configured correctly.`;
        console.error(errorMessage, error);
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  /**
   * Make a POST request
   */
  async post<T = any>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
      const response = await fetch(url, {
        ...options,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: data ? JSON.stringify(data) : undefined,
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText} (${response.status})`);
      }

      return response.json();
    } catch (error: any) {
      // Handle network errors (CORS, connection refused, etc.)
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        const errorMessage = `Failed to connect to API at ${url}. ` +
          `Check if the backend is running and CORS is configured correctly.`;
        console.error(errorMessage, error);
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  /**
   * Make a PUT request
   */
  async put<T = any>(endpoint: string, data?: any, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
      const response = await fetch(url, {
        ...options,
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: data ? JSON.stringify(data) : undefined,
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText} (${response.status})`);
      }

      return response.json();
    } catch (error: any) {
      // Handle network errors (CORS, connection refused, etc.)
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        const errorMessage = `Failed to connect to API at ${url}. ` +
          `Check if the backend is running and CORS is configured correctly.`;
        console.error(errorMessage, error);
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  /**
   * Make a DELETE request
   */
  async delete<T = any>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    try {
      const response = await fetch(url, {
        ...options,
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText} (${response.status})`);
      }

      return response.json();
    } catch (error: any) {
      // Handle network errors (CORS, connection refused, etc.)
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        const errorMessage = `Failed to connect to API at ${url}. ` +
          `Check if the backend is running and CORS is configured correctly.`;
        console.error(errorMessage, error);
        throw new Error(errorMessage);
      }
      throw error;
    }
  },
};
