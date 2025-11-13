// src/utils/ProductContext.jsx
import React, { createContext, useContext, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "./apiClient";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({ page: 1, search: "", category: "" });

  // === GET ALL PRODUCTS (dengan filter & pagination) ===
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: filters.page,
        search: filters.search,
        category: filters.category,
      }).toString();

      const res = await apiClient.get(`/products?${params}`);
      return res.data;
    },
  });

  // === GET ALL CATEGORIES ===
  const getCategories = async () => {
    const res = await apiClient.get("/categories");
    return res.data;
  };

  // GET PRODUCT BY ID
  const getProductById = async (id) => {
    try {
      const res = await apiClient.get(`/products/${id}`);
      return res.data.data; // pastikan struktur ini sesuai API-mu
    } catch (error) {
      console.error("Gagal mengambil produk:", error);
      return null;
    }
  };


  // === ADD PRODUCT ===
  const addProduct = useMutation({
    mutationFn: async (formData) =>
      await apiClient.post("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    onSuccess: () => queryClient.invalidateQueries(["products"]),
  });

  // === UPDATE PRODUCT ===
  const updateProduct = useMutation({
    mutationFn: async ({ id, formData }) =>
      await apiClient.post(`/products/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    onSuccess: () => queryClient.invalidateQueries(["products"]),
  });

  // === DELETE PRODUCT ===
  const deleteProduct = useMutation({
    mutationFn: async (id) => await apiClient.delete(`/products/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["products"]),
  });

  // === RETURN PROVIDER ===
  return (
    <ProductContext.Provider
      value={{
        products: data?.data || [],
        pagination: data?.meta || {},
        isLoading,
        isError,
        filters,
        setFilters,
        addProduct: addProduct.mutateAsync,
        updateProduct: updateProduct.mutateAsync,
        deleteProduct,
        getProductById,
        getCategories,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
