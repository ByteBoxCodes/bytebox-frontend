import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createOrder,
  getPaymentStatus,
  verifyPayment,
} from "@/services/paymentApi";
import { isAuthenticated } from "@/utils/isAuthenticated";

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: createOrder,
  });
};

export const useVerifyPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["header-profile"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["payment-status"] });
      queryClient.invalidateQueries({ queryKey: ["bytePassClaims"] });
      queryClient.invalidateQueries({ queryKey: ["myRewards"] });
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });
};

export const usePaymentStatus = () => {
  return useQuery({
    queryKey: ["payment-status"],
    queryFn: getPaymentStatus,
    enabled: isAuthenticated(),
    retry: false,
  });
};
