import React, { useCallback } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster, toast } from 'react-hot-toast';
import { AlertCircle, RefreshCw } from 'lucide-react';

// Components
import { ErrorBoundary } from './components/ErrorBoundary';
import { TicketInfo } from './components/TicketInfo';
import { CustomerProfile } from './components/CustomerProfile';
import { RecentPosts } from './components/RecentPosts';
import { ReplyDraft } from './components/ReplyDraft';
import { ActionButtons } from './components/ActionButtons';

// Hooks
import { useZendesk } from './hooks/useZendesk';
import { useCustomerData } from './hooks/useCustomerData';
import { useReplyGenerator } from './hooks/useReplyGenerator';
import { useCopyToClipboard } from './hooks/useCopyToClipboard';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const AppContent: React.FC = () => {
  // Core data hooks
  const { ticket, isLoading: ticketLoading, error: ticketError, refresh: refreshTicket } = useZendesk();
  const { 
    customer, 
    posts, 
    isLoading: customerLoading, 
    error: customerError,
    isNotFound: customerNotFound,
    refetch: refetchCustomer 
  } = useCustomerData(ticket?.requester?.email || null);

  // Reply generation
  const { 
    draft, 
    tone, 
    setTone, 
    regenerate: regenerateReply,
    isLoading: replyLoading 
  } = useReplyGenerator(ticket, customer, posts);

  // Copy to clipboard
  const { copyToClipboard, isCopied, error: copyError } = useCopyToClipboard();

  // Combined loading state
  const isLoading = ticketLoading || customerLoading || replyLoading;

  // Error handling
  const hasError = ticketError || customerError;

  // Action handlers
  const handleCopy = useCallback(async () => {
    if (!draft || !draft.trim()) {
      toast.error('No reply draft to copy');
      return;
    }

    const success = await copyToClipboard(draft);
    if (success) {
      toast.success('Reply copied to clipboard!');
    } else {
      toast.error('Failed to copy to clipboard');
    }
  }, [draft, copyToClipboard]);

  const handleRefresh = useCallback(async () => {
    try {
      toast.loading('Refreshing data...', { id: 'refresh' });
      
      // Refresh ticket data first
      await refreshTicket();
      
      // Then refresh customer data
      await refetchCustomer();
      
      toast.success('Data refreshed successfully!', { id: 'refresh' });
    } catch (error) {
      console.error('Error refreshing data:', error);
      toast.error('Failed to refresh data', { id: 'refresh' });
    }
  }, [refreshTicket, refetchCustomer]);

  const handleRegenerate = useCallback(() => {
    regenerateReply();
    toast.success('Reply regenerated!');
  }, [regenerateReply]);

  // Retry handler for errors
  const handleRetry = useCallback(() => {
    handleRefresh();
  }, [handleRefresh]);

  // Error state
  if (hasError && !ticket) {
    return (
      <div className="p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            <h2 className="text-lg font-semibold text-red-900">Unable to Load App</h2>
          </div>
          
          <div className="space-y-3">
            <p className="text-sm text-red-700">
              {ticketError || 'An error occurred while loading the application.'}
            </p>
            
            <button
              onClick={handleRetry}
              className="flex items-center px-4 py-2 text-sm font-medium text-red-700 bg-red-100 border border-red-200 rounded-lg hover:bg-red-200 transition-colors"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sidebar-responsive">
      <div className="space-y-zendesk px-zendesk py-zendesk custom-scrollbar">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">ZenYC Assistant</h1>
              <p className="text-sm text-gray-600">AI-powered customer support helper</p>
              {/* Development mode indicator */}
              {(ticketError && ticketError.includes('mock data')) && (
                <div className="mt-2 flex items-center text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
                  <span className="mr-1">🔧</span>
                  Development Mode - Using Mock Data
                </div>
              )}
            </div>
            <div className="text-xs text-gray-500">
              v1.0
            </div>
          </div>
        </div>

        {/* Ticket Information */}
        <TicketInfo 
          ticket={ticket} 
          isLoading={ticketLoading} 
        />

        {/* Customer Profile */}
        <CustomerProfile 
          customer={customer} 
          isLoading={customerLoading}
          isNotFound={customerNotFound}
        />

        {/* Error display for customer data */}
        {customerError && !customerLoading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center text-red-700">
              <AlertCircle className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Customer Data Error</span>
            </div>
            <p className="text-sm text-red-600 mt-1">{customerError}</p>
            <button
              onClick={refetchCustomer}
              className="mt-2 text-xs text-red-700 hover:text-red-900 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Recent Posts */}
        <RecentPosts 
          posts={posts} 
          isLoading={customerLoading}
        />

        {/* Reply Draft */}
        <ReplyDraft
          draft={draft}
          tone={tone}
          onToneChange={setTone}
          onRegenerate={handleRegenerate}
          isLoading={replyLoading}
        />

        {/* Action Buttons */}
        <ActionButtons
          onCopy={handleCopy}
          onRefresh={handleRefresh}
          onRegenerate={handleRegenerate}
          isLoading={isLoading}
          isCopied={isCopied}
          copyError={copyError}
        />

        {/* Footer */}
        <div className="text-center py-4 border-t border-gray-100 mt-2">
          <p className="text-xs text-gray-500">
            Powered by JSONPlaceholder API • Built with React & ZAF v2
          </p>
          <p className="text-xs text-gray-400 mt-1">
            🚀 Ready for production deployment
          </p>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <AppContent />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              fontSize: '14px',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </ErrorBoundary>
    </QueryClientProvider>
  );
};

export default App;
