import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ProductData } from '../../interface/common';

import { toast } from 'react-toastify';
import {
    searchOurProducts,
    fetchSellersProduct,
    fetchLoggedUsersProducts,
    getProducts,
} from './action.ads';

interface ProductsState {
    Products: ProductData[];
    isLoading: boolean;
    SearchResults: ProductData[];
    searchStatus: 'idle' | 'pending' | 'fulfilled' | 'rejected';
}

const initialState: ProductsState = {
    Products: [],
    isLoading: false,
    SearchResults: [],
    searchStatus: 'idle',
};

export const FetchProductsAsync = createAsyncThunk('products/fetchproductsasync', async () => {
    try {
        const response = await getProducts();
        return response.data.Data;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error; // Re-throw the error to be caught by the rejection handler
    }
});

export const SearchingProduct = createAsyncThunk('products/searchproduct', async (param: any) => {
    try {
        const response = await searchOurProducts(param);
        console.log(param);
        console.log(response);
        console.log(response.data.Data);
        return response.data.Data;
    } catch (error) {
        console.error('Error searching product:', error);
        throw error;
    }
});

export const FetchSellerProducts = createAsyncThunk('products/fetchsellerproducts', async (id: any) => {
    try {
        const response = await fetchSellersProduct(id);
        // console.log(response);
        return response.data.Data;
    } catch (error) {
        console.error('Error fetching seller products:', error);
        throw error; // Re-throw the error to be caught by the rejection handler
    }
});

export const FetchLoggedUsersProducts = createAsyncThunk(
    'products/fetchloggedusersproducts',
    async (id: any) => {
        try {
            const response = await fetchLoggedUsersProducts(id);
            // console.log(response);
            return response.data.Data;
        } catch (error) {
            console.error("Error fetching logged user's products:", error);
            throw error; // Re-throw the error to be caught by the rejection handler
        }
    }
);

const productsSlice = createSlice({
    name: 'products', // Renamed the slice to "products" (lowercase)
    initialState,
    reducers: {
        setProducts: (state, action) => {
            state.Products = action.payload;
        },
        setSearchResults: (state, action) => {
            state.SearchResults = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(FetchProductsAsync.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(FetchProductsAsync.fulfilled, (state, action) => {
                state.isLoading = false;
                state.Products = action.payload;
            })
            .addCase(FetchProductsAsync.rejected, (state, action) => {
                state.isLoading = false;
                console.error('Error fetching products:', action.error);
            });
        builder
            .addCase(SearchingProduct.pending, (state) => {
                state.isLoading = true;
                state.searchStatus = 'pending';
            })
            .addCase(SearchingProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.searchStatus = 'fulfilled';
                state.SearchResults = action.payload;
            })
            .addCase(SearchingProduct.rejected, (state, action) => {
                state.isLoading = false;
                state.searchStatus = 'rejected';
                console.error('Error fetching products:', action.error);
            });
        builder
            .addCase(FetchSellerProducts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(FetchSellerProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.Products = action.payload;
            })
            .addCase(FetchSellerProducts.rejected, (state) => {
                state.isLoading = false;
                toast.error('Error fetching seller products. Please try again later.');
            });
        builder
            .addCase(FetchLoggedUsersProducts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(FetchLoggedUsersProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.Products = action.payload;
            })
            .addCase(FetchLoggedUsersProducts.rejected, (state) => {
                state.isLoading = false;
                toast.error("Error fetching logged user's products. Please try again later.");
            });
    },
});

export const { setProducts, setSearchResults } = productsSlice.actions;

export default productsSlice.reducer;
