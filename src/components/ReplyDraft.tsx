import React from 'react';
import { MessageSquare, Wand2, Volume2, VolumeX } from 'lucide-react';
import type { ReplyDraftProps } from '../types';
import { LoadingSkeleton } from './LoadingSkeleton';

export const ReplyDraft: React.FC<ReplyDraftProps> = ({ 
  draft, 
  tone, 
  onToneChange, 
  onRegenerate,
  isLoading 
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          <MessageSquare className="h-5 w-5 text-indigo-600 mr-2" />
          <h2 className="text-lg font-semibold text-gray-900">Reply Draft</h2>
        </div>
        
        {/* Tone Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Tone:</span>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => onToneChange('friendly')}
              className={`flex items-center px-3 py-1 text-xs font-medium rounded transition-colors ${
                tone === 'friendly'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Friendly tone - warm and conversational"
            >
              <Volume2 className="h-3 w-3 mr-1" />
              Friendly
            </button>
            <button
              onClick={() => onToneChange('concise')}
              className={`flex items-center px-3 py-1 text-xs font-medium rounded transition-colors ${
                tone === 'concise'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Concise tone - brief and to the point"
            >
              <VolumeX className="h-3 w-3 mr-1" />
              Concise
            </button>
          </div>
        </div>
      </div>
      
      {/* Draft Content */}
      <div className="relative">
        {isLoading ? (
          <div className="bg-gray-50 rounded-lg p-4">
            <LoadingSkeleton lines={6} height="h-3" />
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-4 min-h-[200px]">
            <pre className="whitespace-pre-wrap text-sm text-gray-900 font-sans leading-relaxed">
              {draft}
            </pre>
          </div>
        )}
        
        {/* Regenerate Button Overlay */}
        <button
          onClick={onRegenerate}
          disabled={isLoading}
          className="absolute top-2 right-2 flex items-center px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          title="Generate a new version of this reply"
        >
          <Wand2 className={`h-3 w-3 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
          {isLoading ? 'Generating...' : 'Regenerate'}
        </button>
      </div>
      
      {/* Draft Info */}
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-4">
          <span>Characters: {draft.length}</span>
          <span>Words: {draft.split(/\s+/).filter(word => word.length > 0).length}</span>
        </div>
        <div className="flex items-center">
          <span className="capitalize">{tone}</span>
          <span className="mx-1">•</span>
          <span>Auto-generated</span>
        </div>
      </div>
    </div>
  );
};
