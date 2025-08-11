import type { User, Post, ApiError } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

class ApiService {
  private async fetchWithRetry<T>(
    url: string,
    options: RequestInit = {},
    retries = 3
  ): Promise<T> {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
      } catch (error) {
        if (i === retries - 1) {
          throw error;
        }
        // Wait before retrying (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }
    throw new Error('Max retries exceeded');
  }

  async getUserByEmail(email: string): Promise<User | null> {
    if (!email || !email.trim()) {
      throw new Error('Email is required');
    }

    try {
      const users = await this.fetchWithRetry<User[]>(
        `${BASE_URL}/users?email=${encodeURIComponent(email.trim())}`
      );

      // JSONPlaceholder returns an array, we want the first match
      return users.length > 0 ? users[0] : null;
    } catch (error) {
      const apiError: ApiError = {
        message: `Failed to fetch user data: ${error}`,
        status: error instanceof Error && 'status' in error ? (error as any).status : undefined
      };
      throw apiError;
    }
  }

  async getPostsByUserId(userId: number): Promise<Post[]> {
    if (!userId || userId <= 0) {
      throw new Error('Valid user ID is required');
    }

    try {
      const posts = await this.fetchWithRetry<Post[]>(
        `${BASE_URL}/posts?userId=${userId}`
      );

      // Return the last 3 posts (most recent)
      return posts.slice(-3).reverse();
    } catch (error) {
      const apiError: ApiError = {
        message: `Failed to fetch user posts: ${error}`,
        status: error instanceof Error && 'status' in error ? (error as any).status : undefined
      };
      throw apiError;
    }
  }

  async getUserDataWithPosts(email: string): Promise<{
    user: User | null;
    posts: Post[];
    isNotFound: boolean;
  }> {
    try {
      const user = await this.getUserByEmail(email);
      
      if (!user) {
        return {
          user: null,
          posts: [],
          isNotFound: true
        };
      }

      const posts = await this.getPostsByUserId(user.id);
      
      return {
        user,
        posts,
        isNotFound: false
      };
    } catch (error) {
      // Re-throw the error to be handled by the calling code
      throw error;
    }
  }

  // Utility method to check if API is accessible
  async checkApiHealth(): Promise<boolean> {
    try {
      await this.fetchWithRetry(`${BASE_URL}/users?_limit=1`);
      return true;
    } catch {
      return false;
    }
  }
}

export const apiService = new ApiService();
