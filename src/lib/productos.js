import apiClient from "./apiClient";

export const getProductos = async () => {

  const res = await apiClient.get("/productos");
  return res.data;

};

export const createProducto = async (data) => {

  const res = await apiClient.post("/productos", data);
  return res.data;

};

export const deleteProducto = async (id) => {

  const res = await apiClient.delete(`/productos/${id}`);
  return res.data;

};