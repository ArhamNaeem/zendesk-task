import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/apiService';
import type { UseCustomerDataReturn, User, Post } from '../types';

export const useCustomerData = (email: string | null): UseCustomerDataReturn => {
  const [customer, setCustomer] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);

  const fetchCustomerData = useCallback(async () => {
    if (!email || !email.trim()) {
      setCustomer(null);
      setPosts([]);
      setIsNotFound(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setIsNotFound(false);

    try {
      const result = await apiService.getUserDataWithPosts(email.trim());
      
      setCustomer(result.user);
      setPosts(result.posts);
      setIsNotFound(result.isNotFound);
      
      if (result.isNotFound) {
        console.log(`Customer not found for email: ${email}`);
      } else {
        console.log(`Found customer: ${result.user?.name} with ${result.posts.length} recent posts`);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch customer data';
      setError(errorMessage);
      setCustomer(null);
      setPosts([]);
      setIsNotFound(false);
      console.error('Error fetching customer data:', err);
    } finally {
      setIsLoading(false);
    }
  }, [email]);

  const refetch = useCallback(async () => {
    await fetchCustomerData();
  }, [fetchCustomerData]);

  useEffect(() => {
    fetchCustomerData();
  }, [fetchCustomerData]);

  return {
    customer,
    posts,
    isLoading,
    error,
    isNotFound,
    refetch
  };
};
