import { loadProduct, setLoading, setError } from "../reducers/productSlice";
import axios from "../../api/axiosConfig";
import { toast } from "react-toastify";

export const asyncLoadProduct = (currentPage) => async (dispatch) => {
    dispatch(setLoading(true));
    dispatch(setError(false));

    try {
        const { data } = await axios.get(`/products?_page=${currentPage}&_per_page=8`);
        dispatch(loadProduct({ productsData: data.data, totalPages: data.pages, currentPage }));
    } catch (error) {
        console.error(error);
        dispatch(setLoading(false));
        dispatch(setError(true));
    }
};

export const asyncCreateProduct = (product) => async (dispatch, getState) => {
    try {
        await axios.post("/products", product);

        const { data: pagination } = await axios.get('/products?_page=1&_per_page=8');
        const lastPage = pagination.pages;

        await dispatch(asyncLoadProduct(lastPage));
        toast.success("Product is created successfully");
    } catch (error) {
        console.error(error);
    }
};

export const asyncUpdateProduct = (product, id, currentPage) => async (dispatch) => {
    try {
        await axios.patch(`/products/${id}`, product);
        await dispatch(asyncLoadProduct(currentPage));
        toast.success("Product updated successfully");
    } catch (error) {
        console.error(error);
    }
};

export const asyncDeleteProduct = (id, currentPage) => async (dispatch) => {
    try {
        await axios.delete("/products/" + id);

        const { data: pagination } = await axios.get('/products?_page=1&_per_page=8');
        const lastPage = pagination.pages;
        
        if (lastPage === 0) await dispatch(asyncLoadProduct(1));
        else if (currentPage > lastPage) await dispatch(asyncLoadProduct(lastPage));
        else await dispatch(asyncLoadProduct(currentPage));
        toast.error("Product deleted successfully");
    } catch (error) {
        console.error(error);
    }
};
