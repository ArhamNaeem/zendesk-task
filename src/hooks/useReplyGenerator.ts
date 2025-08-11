import { useState, useCallback, useMemo } from 'react';
import { replyGenerator } from '../services/replyTemplates';
import type { UseReplyGeneratorReturn, TicketData, User, Post, ReplyTone } from '../types';

export const useReplyGenerator = (
  ticket: TicketData | null,
  customer: User | null,
  posts: Post[]
): UseReplyGeneratorReturn => {
  const [tone, setTone] = useState<ReplyTone>('friendly');
  const [isLoading, setIsLoading] = useState(false);

  const generateDraft = useCallback((selectedTone: ReplyTone = tone) => {
    if (!ticket) {
      return 'Unable to generate reply: No ticket data available.';
    }

    try {
      if (customer) {
        return replyGenerator.generateReply(ticket, customer, posts, selectedTone);
      } else {
        return replyGenerator.generateFallbackReply(ticket, selectedTone);
      }
    } catch (error) {
      console.error('Error generating reply draft:', error);
      return 'Unable to generate reply at this time. Please try again.';
    }
  }, [ticket, customer, posts, tone]);

  const draft = useMemo(() => {
    return generateDraft();
  }, [generateDraft]);

  const regenerate = useCallback(() => {
    setIsLoading(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  const handleToneChange = useCallback((newTone: ReplyTone) => {
    setTone(newTone);
  }, []);

  return {
    draft,
    tone,
    setTone: handleToneChange,
    regenerate,
    isLoading
  };
};
