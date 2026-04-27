import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Update this to your actual backend base URL
const API_URL = "http://localhost:8000/product/all-products";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (filterParams = {}, { rejectWithValue }) => {
    try {
      // 1. Clean the params: Remove empty strings or nulls so the URL stays clean
      const activeParams = Object.fromEntries(
        Object.entries(filterParams).filter(([_, value]) => value !== "" && value !== null)
      );

      const response = await axios.get(API_URL, {
        params: activeParams, 
      });

      // Based on your backend response: { success: true, totalCount: X, products: [...] }
      return response.data; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch products"
      );
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    totalItems: 0,
    loading: false,
    error: null,
    activeFilters: {
      category: "",
      subCategory: "",
      brand: "",
      color: "",
      price: "",
      sort: "",
    },
  },
  reducers: {
    // This updates your global filter state
    updateFilters: (state, action) => {
      state.activeFilters = { ...state.activeFilters, ...action.payload };
    },
    resetFilters: (state) => {
      state.activeFilters = {
        category: "",
        subCategory: "",
        brand: "",
        color: "",
        price: "",
        sort: "",
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products; // Matches your "products" key
        state.totalItems = action.payload.totalCount; // Matches your "totalCount" key
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { updateFilters, resetFilters } = productSlice.actions;
export default productSlice.reducer;