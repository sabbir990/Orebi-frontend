import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { app } from '../../Firebase/firebase.config';
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile, 
    updatePassword
} from "firebase/auth";

const auth = getAuth(app);

// HELPER: Convert Firebase user to a plain, serializable object
const getCleanUser = (user) => {
    if (!user) return null;
    return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
    };
};

export const signUpUser = createAsyncThunk("auth/signUpUser",
    async (userInformation, { rejectWithValue }) => {
        try {
            const result = await createUserWithEmailAndPassword(auth, userInformation.email, userInformation.firstpassword);
            // CRITICAL FIX: Extract only serializable data
            return getCleanUser(result.user);
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const loginUser = createAsyncThunk("auth/loginUser",
    async (userInformation, { rejectWithValue }) => {
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                userInformation.email,
                userInformation.password
            );
            // CRITICAL FIX: Extract only serializable data
            return getCleanUser(userCredential.user);
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const logoutUser = createAsyncThunk("auth/logoutUser",
    async (_, { rejectWithValue }) => {
        try {
            await signOut(auth);
            return null;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const updateAccountDetails = createAsyncThunk(
    "auth/updateAccountDetails",
    async ({ displayName, newPassword }, { rejectWithValue }) => {
        try {
            const user = auth.currentUser;
            if (!user) throw new Error("No user found");

            if (displayName) {
                await updateProfile(user, { displayName });
            }

            if (newPassword && newPassword.trim().length >= 6) {
                await updatePassword(user, newPassword);
            } else if (newPassword && newPassword.trim().length < 6) {
                throw new Error("Password must be at least 6 characters long");
            }

            return {
                displayName: user.displayName,
                email: user.email,
                uid: user.uid
            };
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

const authInitialState = {
    user: null,
    loggedIn: false,
    loading: false,
    error: false
}

export const authSlice = createSlice({
    name: 'auth',
    initialState: authInitialState,
    reducers: {
        setUser: (state, action) => {
            // Ensure data being passed from App.js is also cleaned
            state.user = action.payload ? getCleanUser(action.payload) : null;
            state.loggedIn = !!action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            // Sign Up
            .addCase(signUpUser.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(signUpUser.fulfilled, (state, action) => {
                state.loading = false;
                state.loggedIn = true;
                state.user = action.payload; // Already cleaned in thunk
            })
            .addCase(signUpUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.loggedIn = true;
                state.user = action.payload; // Already cleaned in thunk
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Logout
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.loggedIn = false;
                state.loading = false;
            })
            // Account Update
            .addCase(updateAccountDetails.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(updateAccountDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.user = { ...state.user, ...action.payload };
                state.error = false;
            })
            .addCase(updateAccountDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;