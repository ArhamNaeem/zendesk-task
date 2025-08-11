import { useState, useEffect, useCallback } from 'react';
import { zendeskService } from '../services/zendeskService';
import type { UseZendeskReturn, TicketData } from '../types';

export const useZendesk = (): UseZendeskReturn => {
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTicketData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      let ticketData: TicketData;
      
      // Check if we should use development mode
      const shouldUseMockData = zendeskService.isDevelopmentMode() || !zendeskService.isZAFAvailable();
      
      if (shouldUseMockData) {
        // Use mock data for development or when ZAF is not available
        console.log('🔧 Development mode: Using mock ticket data');
        console.log('📧 Mock email: Sincere@april.biz');
        ticketData = zendeskService.getMockTicketData();
        // Simulate API delay for realistic UX
        await new Promise(resolve => setTimeout(resolve, 800));
      } else {
        // Production mode: Use real ZAF client
        console.log('🎫 Production mode: Fetching real ticket data from Zendesk');
        try {
          ticketData = await zendeskService.getTicketData();
        } catch (zafError) {
          // If ZAF fails, fall back to mock data with a warning
          console.warn('ZAF failed, falling back to mock data:', zafError);
          ticketData = zendeskService.getMockTicketData();
          setError('Using mock data - ZAF client unavailable');
        }
      }
      
      setTicket(ticketData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch ticket data';
      console.error('Error in fetchTicketData:', err);
      
      // As a last resort, try to use mock data
      try {
        console.log('🚨 Error occurred, attempting to use mock data as fallback');
        const mockData = zendeskService.getMockTicketData();
        setTicket(mockData);
        setError(`Using mock data - ${errorMessage}`);
      } catch (mockError) {
        setError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    await fetchTicketData();
  }, [fetchTicketData]);

  useEffect(() => {
    fetchTicketData();
  }, [fetchTicketData]);

  return {
    ticket,
    isLoading,
    error,
    refresh
  };
};
