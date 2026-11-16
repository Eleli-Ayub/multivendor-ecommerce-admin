import { toast } from "react-toastify";
import { axiosService } from "../helpers/axios";

export const FetchProducts = async () => {
  try {
    const response = await axiosService.get("/products/getproducts");
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message);
  }
};

export const createProduct = async (payload: any): Promise<any> => {
  try {
    const response = await axiosService.post("/products/addproduct", payload);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};
export const getSingleProduct = async (id: any): Promise<any> => {
  try {
    const response = await axiosService.get(
      `/products/getproducts/single/${id}`
    );

    console.log();
    return response.data.Data;
  } catch (error: any) {
    console.log(error);
    throw new Error();
  }
};

export const fetchOurProducts = async () => {
  // Your API call using Axios
  const response = await axiosService.get("/products/getmarketplaceproducts");
  return response;
};

export const searchOurProducts = async (param: any) => {
  console.log(param);
  const response = await axiosService.get(
    `/products/getmarketplaceproducts?search=${param}`
  );
  return response;
};

export const fetchOurSingleProduct = async (id: any) => {
  // Your API call using Axios
  const response = await axiosService.get(`/products/getproducts/single/${id}`);
  return response;
};

export const fetchSingle = async (id: any) => {
  // Your API call using Axios
  const response = await axiosService.get(`/products/getproducts/single/${id}`);
  return response;
};

export const fetchSellersProduct = async (id: any) => {
  // Your API call using Axios
  const response = await axiosService.get(
    `/products/getproducts/singleuserproducts?id=${id}`
  );
  return response;
};

export const fetchLoggedUsersProducts = async (id: any) => {
  // Your API call using Axios
  const response = await axiosService.get(
    `/products/getproducts/singleuserproduct?id=${id}`
  );
  return response;
};

export const ApproveProduct = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/admin/panel/approveproduct?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};
export const RejectProduct = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/products/deactivate?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const ActivateProduct = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/products/activate?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};
export const DeactivateProduct = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/products/deactivate?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const DeleteProduct = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(
      `/products/deleteproduct?id=${id}`
    );
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const RestoreProduct = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/products/restore?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const UpdateProduct = async (id: string, payload: any): Promise<any> => {
  try {
    const response = await axiosService.post(
      `/products/updateproduct?id=${id}`,
      payload
    );
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const getProducts = async () => {
  try {
    const response = await axiosService.get("/products/getproducts");
    return response;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message);
  }
};

export const createMainAd = async (payload: any): Promise<any> => {
  try {
    const response = await axiosService.post("/promoted-products/create", payload);
    if (response.status === 200) {
      toast.success("Promoted product created...");
    } else {
      toast.success("Error creating promoted product..");
    }
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const fetchMainAds = async () => {
  const response = await axiosService.get("/promoted-products");
  return response;
};

export const fetchSingleMainAd = async (id: any) => {
  // Your API call using Axios
  const response = await axiosService.get(
    `/promoted-products/single?id=${id}`
  );
  return response;
};

export const ActivateMainAd = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/promoted-products/activate?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};
export const DeactivateMainad = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/promoted-products/deactivate?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const Deletemainad = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/promoted-products/delete?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};

export const RestoreMainAd = async (id: string): Promise<any> => {
  try {
    const response = await axiosService.post(`/promoted-products/restore?id=${id}`);
    return response;
  } catch (error: any) {
    console.error(error);
    throw new Error();
  }
};
