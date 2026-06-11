export interface SocialProofComment {
  id: string;
  name: string;
  location: string;
  avatarUrl?: string;
  rating: number;
  date: string;
  text: string;
  isVerified: boolean;
  likes: number;
  replies?: CommentReply[];
}

export interface CommentReply {
  id: string;
  name: string;
  location: string;
  text: string;
  date: string;
  likes: number;
}

export interface LiveNotificationItem {
  id: string;
  name: string;
  location: string;
  action: 'entered' | 'purchased' | 'viewing';
  timestamp: Date;
}

export interface FAQItem {
  question: string;
  answer: string;
}
