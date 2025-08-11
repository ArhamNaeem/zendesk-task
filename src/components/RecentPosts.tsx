import React from 'react';
import { FileText, MessageCircle } from 'lucide-react';
import type { RecentPostsProps } from '../types';
import { CardSkeleton } from './LoadingSkeleton';

export const RecentPosts: React.FC<RecentPostsProps> = ({ posts, isLoading }) => {
  if (isLoading) {
    return <CardSkeleton className="mb-4" />;
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
      <div className="flex items-center mb-3">
        <MessageCircle className="h-5 w-5 text-purple-600 mr-2" />
        <h2 className="text-lg font-semibold text-gray-900">Recent Posts</h2>
        {posts.length > 0 && (
          <span className="ml-auto text-sm text-gray-500">
            Last {Math.min(posts.length, 3)} posts
          </span>
        )}
      </div>
      
      {posts.length === 0 ? (
        <div className="text-center py-6 text-gray-500">
          <FileText className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p className="text-sm">No recent posts found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.slice(0, 3).map((post, index) => (
            <div 
              key={post.id}
              className="border-l-4 border-purple-200 pl-3 py-2 bg-purple-50 rounded-r"
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center mt-1 text-xs text-gray-500">
                    <span>Post #{post.id}</span>
                    <span className="mx-1">•</span>
                    <span>Recent activity</span>
                  </div>
                </div>
                <div className="ml-2 flex-shrink-0">
                  <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-medium text-purple-600 bg-purple-100 rounded-full">
                    {index + 1}
                  </span>
                </div>
              </div>
              
              {/* Show a preview of the post body if available */}
              {post.body && (
                <div className="mt-2 text-xs text-gray-600 line-clamp-2">
                  {post.body.substring(0, 100)}
                  {post.body.length > 100 ? '...' : ''}
                </div>
              )}
            </div>
          ))}
          
          {posts.length > 3 && (
            <div className="text-center pt-2">
              <span className="text-xs text-gray-500">
                + {posts.length - 3} more posts not shown
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
