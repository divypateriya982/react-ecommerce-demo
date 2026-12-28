import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: 'product',
    initialState: {
        products: {
            productsData: [],
            totalPages: 0,
            currentPage: 1
        },
        loading: false,
        error: false
    },
    reducers: {
        loadProduct: (state, action) => {
            const { productsData, currentPage, totalPages } = action.payload;
            state.products.productsData = productsData;
            state.products.currentPage = currentPage;
            state.products.totalPages = totalPages;
            state.loading = false;
            state.error = false;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
        resetCurrentPage: (state) => {
            state.currentPage = 1
        }
    }
});

export const { loadProduct, setLoading, setError, resetCurrentPage } = productSlice.actions
export default productSlice.reducer