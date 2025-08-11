import React from 'react';
import { Copy, RefreshCw, Wand2, Check, AlertCircle } from 'lucide-react';
import type { ActionButtonsProps } from '../types';

interface ExtendedActionButtonsProps extends ActionButtonsProps {
  isCopied?: boolean;
  copyError?: string | null;
}

export const ActionButtons: React.FC<ExtendedActionButtonsProps> = ({ 
  onCopy, 
  onRefresh, 
  onRegenerate,
  isLoading,
  disabled = false,
  isCopied = false,
  copyError = null
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex flex-col space-y-3">
        {/* Primary Actions Row */}
        <div className="flex space-x-3">
          {/* Copy Button */}
          <button
            onClick={onCopy}
            disabled={disabled || isLoading}
            className={`flex-1 flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none ${
              isCopied
                ? 'bg-green-100 text-green-700 border border-green-200 focus:ring-green-500'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 focus:ring-indigo-500 transform hover:scale-105 active:scale-95'
            } disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`}
            title={isCopied ? 'Copied to clipboard!' : 'Copy reply draft to clipboard'}
            aria-label={isCopied ? 'Copied to clipboard!' : 'Copy reply draft to clipboard'}
          >
            {isCopied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy to Clipboard
              </>
            )}
          </button>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={disabled || isLoading}
            className="flex items-center justify-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Refresh customer data and regenerate reply"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>

        {/* Secondary Actions Row */}
        <div className="flex space-x-3">
          {/* Regenerate Button */}
          <button
            onClick={onRegenerate}
            disabled={disabled || isLoading}
            className="flex-1 flex items-center justify-center px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 hover:text-purple-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Generate a new version of the reply with different wording"
          >
            <Wand2 className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            {isLoading ? 'Generating...' : 'Regenerate Reply'}
          </button>
        </div>

        {/* Error Message */}
        {copyError && (
          <div className="flex items-center p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>{copyError}</span>
          </div>
        )}

        {/* Success Message */}
        {isCopied && (
          <div className="flex items-center p-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg">
            <Check className="h-4 w-4 mr-2 flex-shrink-0" />
            <span>Reply draft copied to clipboard successfully!</span>
          </div>
        )}
      </div>

      {/* Help Text */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500 text-center">
          Copy the generated reply to your clipboard, then paste it into the ticket response field
        </p>
      </div>
    </div>
  );
};
