import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosPublic from "./useAxiosPublic";

const useRole = () => {
  const { user, loading } = useAuth();
  const axiosPublic = useAxiosPublic();

  const { data: roleData, isLoading: isRoleLoading } = useQuery({
    queryKey: [user?.email, 'userRole'],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const res = await axiosPublic.get(`/users/role/${user.email}`);
      return res.data;
    }
  });

  return [roleData?.role, isRoleLoading, roleData?.isFraud];
};

export default useRole;
