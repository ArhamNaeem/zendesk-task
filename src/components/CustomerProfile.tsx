import React from 'react';
import { User, Building, MapPin, Globe, AlertCircle, UserX } from 'lucide-react';
import type { CustomerProfileProps } from '../types';
import { CardSkeleton } from './LoadingSkeleton';

export const CustomerProfile: React.FC<CustomerProfileProps> = ({ 
  customer, 
  isLoading, 
  isNotFound 
}) => {
  if (isLoading) {
    return <CardSkeleton className="mb-4" />;
  }

  if (isNotFound) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
        <div className="flex items-center text-yellow-700">
          <UserX className="h-5 w-5 mr-2" />
          <span className="font-medium">Customer not found</span>
        </div>
        <p className="text-sm text-yellow-600 mt-1">
          No customer profile found for this email address.
        </p>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
        <div className="flex items-center text-gray-600">
          <AlertCircle className="h-5 w-5 mr-2" />
          <span className="font-medium">No customer data</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
      <div className="flex items-center mb-3">
        <User className="h-5 w-5 text-green-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">Customer Profile</h2>
      </div>
      
      <div className="space-y-3">
        {/* Name */}
        <div className="flex items-start">
          <User className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Name</div>
            <div className="text-sm text-gray-900">
              {customer.name}
            </div>
            {customer.username && (
              <div className="text-xs text-gray-500">@{customer.username}</div>
            )}
          </div>
        </div>

        {/* Company */}
        <div className="flex items-start">
          <Building className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Company</div>
            <div className="text-sm text-gray-900 font-medium">
              {customer.company?.name || 'No company information'}
            </div>
            {customer.company?.catchPhrase && (
              <div className="text-xs text-gray-500 italic mt-1 bg-gray-50 px-2 py-1 rounded">
                "{customer.company.catchPhrase}"
              </div>
            )}
            {customer.company?.bs && (
              <div className="text-xs text-gray-400 mt-1">
                Business: {customer.company.bs}
              </div>
            )}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start">
          <MapPin className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Location</div>
            <div className="text-sm text-gray-900">
              {customer.address?.city || 'No city information'}
              {customer.address?.zipcode && `, ${customer.address.zipcode}`}
            </div>
            {customer.address?.street && (
              <div className="text-xs text-gray-500">
                {customer.address.street}
                {customer.address.suite && `, ${customer.address.suite}`}
              </div>
            )}
          </div>
        </div>

        {/* Website */}
        <div className="flex items-start">
          <Globe className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-700">Website</div>
            {customer.website ? (
              <a 
                href={`https://${customer.website.replace(/^https?:\/\//, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:text-blue-800 underline break-all"
              >
                {customer.website}
              </a>
            ) : (
              <div className="text-sm text-gray-500">No website provided</div>
            )}
          </div>
        </div>

        {/* Phone */}
        {customer.phone && (
          <div className="flex items-start">
            <div className="h-4 w-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0">📞</div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-gray-700">Phone</div>
              <div className="text-sm text-gray-900">
                {customer.phone}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
