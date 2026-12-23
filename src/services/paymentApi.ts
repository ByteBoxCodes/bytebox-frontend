import api from "@/lib/axios";

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  planType: string;
}

export interface VerifyOrderPayload {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export interface PaymentHistoryItem {
  id: string;
  orderId: string | null;
  paymentId: string | null;
  subscriptionId: string | null;
  planType: string;
  amountPaise: number | null;
  currency: string | null;
  status: string;
  paidAt: string | null;
  expiryDate: string | null;
  active: boolean;
}

export interface PaymentStatusData {
  isPremium: boolean;
  planType: string;
  activeOrderId: string | null;
  activePaymentId: string | null;
  paidAt: string | null;
  history: PaymentHistoryItem[];
}

export const createOrder = async (): Promise<CreateOrderResponse> => {
  const response = await api.post<CreateOrderResponse>("/payment/create-order");
  return response.data;
};

export const verifyPayment = async (data: VerifyOrderPayload) => {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: PaymentStatusData;
  }>("/payment/verify", data);
  return response.data;
};

export const getPaymentStatus = async (): Promise<PaymentStatusData> => {
  const response = await api.get<{
    success: boolean;
    message: string;
    data: PaymentStatusData;
  }>("/payment/status");
  return response.data.data;
};
