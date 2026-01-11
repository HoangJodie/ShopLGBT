import apiClient from "../../lib/apiClient";

export const getProducts = async () => 
    await apiClient.get('/api/products');