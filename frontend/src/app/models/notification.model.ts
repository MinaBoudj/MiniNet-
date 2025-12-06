export interface Notification {
  id: number;
  userId: number;
  type: string;
  message: string;
  readStatus: boolean;
  createdAt: number;
}
