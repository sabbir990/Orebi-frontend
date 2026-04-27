import { configureStore } from "@reduxjs/toolkit";
import authReducer from './Slices/auth.slice';

export const store = configureStore({
    reducer: {
        auth: authReducer
    }
})