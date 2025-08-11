import React from 'react';
import { Mail, FileText, MessageSquare } from 'lucide-react';
import type { TicketInfoProps } from '../types';
import { CardSkeleton } from './LoadingSkeleton';

export const TicketInfo: React.FC<TicketInfoProps> = React.memo(({ ticket, isLoading }) => {
  if (isLoading) {
    return <CardSkeleton className="mb-4" />;
  }

  if (!ticket) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
        <div className="flex items-center text-red-700">
          <MessageSquare className="h-5 w-5 mr-2" />
          <span className="font-medium">No ticket data available</span>
        </div>
      </div>
    );
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
      <div className="flex items-center mb-3">
        <MessageSquare className="h-5 w-5 text-blue-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">Ticket Information</h2>
      </div>
      
      <div className="space-y-3">
        {/* Requester Email */}
        <div className="flex items-start">
          <Mail className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Requester</div>
            <div className="text-sm text-gray-900 break-all">
              {ticket.requester.email || 'No email provided'}
            </div>
          </div>
        </div>

        {/* Subject */}
        <div className="flex items-start">
          <FileText className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Subject</div>
            <div className="text-sm text-gray-900" title={ticket.subject}>
              {ticket.subject ? truncateText(ticket.subject, 100) : 'No subject provided'}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="flex items-start">
          <MessageSquare className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Description</div>
            <div className="text-sm text-gray-900 whitespace-pre-wrap" title={ticket.description}>
              {ticket.description ? truncateText(ticket.description, 200) : 'No description provided'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

TicketInfo.displayName = 'TicketInfo';
