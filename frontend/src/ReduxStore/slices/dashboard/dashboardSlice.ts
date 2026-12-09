import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const orders = {
  success: null,
  data: {
    orders: [],
    pagination: {},
  },
};
const stats = {
  success: null,
  data: {
    deliveredOrders: null,
    pendingOrders: null,
    shippedOrders: null,
    totalOrders: null,
    totalSpent: null,
  },
};
const userProfile = {
  success: null,
  data: {
    id: null,
    name: null,
    email: null,
    address: null,
    role: null,
    createdAt: null,
    updatedAt: null,
  },
};
const initialState: any = {
  loading: false,
  error: null,
  orders: orders,
  orderStats: stats,
  userProfile: userProfile,
};
const Api = import.meta.env.VITE_API_URL_API;

export const ordersFetch = createAsyncThunk(
  "order/fetch",
  async (queryParams: any, { rejectWithValue }) => {
    console.log("order fetch called", queryParams);
    try {
      const response = await fetch(`${Api}/orders/${queryParams.toString()}`, {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        return rejectWithValue(errorData.message || "Failed to fetch orders");
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      console.error("Error fetching orders:", error);
      return rejectWithValue(error.message || "Network error occurred");
    }
  }
);

export const statsFetch = createAsyncThunk(
  "stats/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${Api}/orders/stats`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Failed to fetch stats");
      }

      const data = await res.json();
      return data;
    } catch (error: any) {
      console.error("Error fetching order stats:", error);
      return rejectWithValue(error.message || "Network error occurred");
    }
  }
);

export const getUserProfile = createAsyncThunk(
  "user/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      console.log("getuserprofile called");
      const res = await fetch(`${Api}/get-user-profile`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(
          errorData.message || "Failed to fetch user profile"
        );
      }

      const data = await res.json();
      console.log("dashboard slice user data", data);
      return data;
    } catch (error: any) {
      console.error("Error fetching user profile:", error);
      return rejectWithValue(error.message || "Network error occurred");
    }
  }
);

// Update user name
export const updateUserName = createAsyncThunk(
  "user/updateName",
  async (name: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`${Api}/user/profile/name`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ name }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        return rejectWithValue(data.error || "Failed to update name");
      }

      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update name");
    }
  }
);

// Update user address
export const updateUserAddress = createAsyncThunk(
  "user/updateAddress",
  async (address: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`${Api}/user/profile/address`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ address }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        return rejectWithValue(data.error || "Failed to update address");
      }

      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update address");
    }
  }
);

// Change password
export const changePassword = createAsyncThunk(
  "user/changePassword",
  async (
    {
      currentPassword,
      newPassword,
    }: { currentPassword: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await fetch(`${Api}/user/profile/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        return rejectWithValue(data.error || "Failed to change password");
      }

      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to change password");
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Orders Fetch
    builder
      .addCase(ordersFetch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ordersFetch.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
        state.error = null;
      })
      .addCase(ordersFetch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // Keep the initial state structure
      });

    // Stats Fetch
    builder
      .addCase(statsFetch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(statsFetch.fulfilled, (state, action) => {
        state.loading = false;
        state.orderStats = action.payload;
        state.error = null;
      })
      .addCase(statsFetch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // User Profile Fetch
    builder
      .addCase(getUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.userProfile = action.payload;
        state.error = null;
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Update User Name
    builder
      .addCase(updateUserName.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserName.fulfilled, (state, action) => {
        state.loading = false;
        state.userProfile.data = action.payload.data;
        state.error = null;
      })
      .addCase(updateUserName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Update User Address
    builder
      .addCase(updateUserAddress.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.userProfile.data = action.payload.data;
        state.error = null;
      })
      .addCase(updateUserAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Change Password
    builder
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = dashboardSlice.actions;
export const dashboardSliceReducer = dashboardSlice.reducer;
