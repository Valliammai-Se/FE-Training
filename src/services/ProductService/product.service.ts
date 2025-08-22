import axiosInstance from "../../interceptor/axiosInstance";
import Notification from "../../shared/components/Notification";
import { NotificationTypes } from "../../enums/notificationTypes";
import { ApiRoutes } from "../../routes/routeConstants/apiRoutes";


const ProductService = () => {
  const getProducts = async (setLoading: React.Dispatch<React.SetStateAction<boolean>>, page?: number) => {
    setLoading(true);
    try {

      const response = await axiosInstance.get(ApiRoutes.PRODUCTS_LIST, {
        params: {page : page ?? 1},
      });
      console.log(response)
      return response.data;
    } catch (error: any) {
      console.error("Fetching products failed", error);
      Notification({
        message: error.response?.data?.error?.message || "Failed to fetch products",
        description: "",
        type: NotificationTypes.ERROR,
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCompanyLogo = async (setLoading: React.Dispatch<React.SetStateAction<boolean>>) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");

      const response = await axiosInstance.get(ApiRoutes.COMPANY, {
        headers: {
          Authorization: `${token}`,
        },
      });

      return response.data;
    } catch (error: any) {
      console.error("Fetching products failed", error);
      Notification({
        message: error.response?.data?.error?.message || "Failed to fetch products",
        description: "",
        type: NotificationTypes.ERROR,
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    getProducts,
    getCompanyLogo
  };
};

export default ProductService;
