export interface Campaign {
  id?: string;
  creatorId: string;
  title: string;
  description: string;
  goalAmount: number;
  raisedAmount: number;
  donorCount: number;
  deadline: string;
  imageUrl?: string;
  videoUrl?: string;
  contactInfo?: {
    name: string;
    phone: string;
  };
  paymentInfo?: {
    bkash?: string;
    nagad?: string;
    rocket?: string;
    bankAccount?: string;
  };
  createdAt: string;
  status: 'active' | 'completed' | 'cancelled';
}
