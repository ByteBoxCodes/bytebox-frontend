import { getHeaderProfile } from "@/apis/profileApi";
import { useQuery } from "@tanstack/react-query";

export const useGetHeaderProfile = () => {
  const hasToken = Boolean(localStorage.getItem("token"));
  return useQuery({
    queryKey: ["header-profile"],
    queryFn: getHeaderProfile,
    enabled: hasToken,
    retry: false,
  });
};
