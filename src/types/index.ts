// Zendesk App Framework types
export interface ZAFClient {
  init(): Promise<ZAFClient>;
  get(paths: string[]): Promise<Record<string, any>>;
  invoke(action: string, ...args: any[]): Promise<any>;
}

// Zendesk ticket data
export interface TicketData {
  requester: {
    email: string;
  };
  subject: string;
  description: string;
}

// JSONPlaceholder API types
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// App state types
export interface AppState {
  ticket: TicketData | null;
  customer: User | null;
  posts: Post[];
  replyDraft: string;
  isLoading: boolean;
  error: string | null;
  isCustomerNotFound: boolean;
}

// Reply generation types
export type ReplyTone = 'friendly' | 'concise';

export interface ReplyTemplate {
  tone: ReplyTone;
  template: string;
}

// API response types
export interface ApiError {
  message: string;
  status?: number;
}

// Component props types
export interface TicketInfoProps {
  ticket: TicketData | null;
  isLoading: boolean;
}

export interface CustomerProfileProps {
  customer: User | null;
  isLoading: boolean;
  isNotFound: boolean;
}

export interface RecentPostsProps {
  posts: Post[];
  isLoading: boolean;
}

export interface ReplyDraftProps {
  draft: string;
  tone: ReplyTone;
  onToneChange: (tone: ReplyTone) => void;
  onRegenerate: () => void;
  isLoading: boolean;
}

export interface ActionButtonsProps {
  onCopy: () => void;
  onRefresh: () => void;
  onRegenerate: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

// Hook return types
export interface UseZendeskReturn {
  ticket: TicketData | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export interface UseCustomerDataReturn {
  customer: User | null;
  posts: Post[];
  isLoading: boolean;
  error: string | null;
  isNotFound: boolean;
  refetch: () => Promise<void>;
}

export interface UseReplyGeneratorReturn {
  draft: string;
  tone: ReplyTone;
  setTone: (tone: ReplyTone) => void;
  regenerate: () => void;
  isLoading: boolean;
}

// Global window types for ZAF
declare global {
  interface Window {
    ZAFClient: {
      init(): Promise<ZAFClient>;
    };
  }
}
