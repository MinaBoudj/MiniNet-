export interface Conversation {
  id: number;
  otherUserId: number;
  otherUsername: string;
  lastMessage?: string;
}
