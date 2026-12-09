// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// interface User {
//   id: string | null;
//   name: string;
//   email: string;
//   address: string;
//   role: string;
//   wishlist: string[];
//   createdAt: string | null;
//   updatedAt: string | null;
// }

// interface AuthState {
//   user: {
//     success: boolean | null;
//     data: User;
//   } | null;
//   success: boolean | null;
//   error: string | null;
//   status: "idle" | "loading" | "succeeded" | "failed";
// }

// const initialState: AuthState = {
//   user: null,
//   success: null,
//   error: null,
//   status: "idle",
// };

// // Verification Email
// export const verificationEmail = createAsyncThunk(
//   "verificationEmail",
//   async ({
//     name,
//     email,
//     password,
//   }: {
//     name: string;
//     email: string;
//     password: string;
//   }) => {
//     const res = await fetch(
//       `${import.meta.env.VITE_API_URL_API}/verificationemail`,
//       {
//         method: "POST",
//         credentials: "include",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ name, email, password }),
//       }
//     );
//     return await res.json();
//   }
// );

// // Register
// export const registerFunction = createAsyncThunk(
//   "auth/register",
//   async ({
//     email,
//     password,
//     name,
//     image,
//   }: {
//     email: string;
//     password: string;
//     name: string;
//     image?: File;
//   }) => {
//     const formData = new FormData();
//     formData.append("email", email);
//     formData.append("password", password);
//     formData.append("name", name);
//     if (image) {
//       formData.append("image", image);
//     }

//     const res = await fetch(`${import.meta.env.VITE_API_URL_API}/register`, {
//       method: "POST",
//       credentials: "include",
//       body: formData,
//     });

//     return await res.json();
//   }
// );

// // Logout
// export const logoutFunction = createAsyncThunk("auth/logout", async () => {
//   const res = await fetch(`${import.meta.env.VITE_API_URL_API}/logout`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     credentials: "include",
//   });

//   return await res.json();
// });
// // Login
// export const loginFunction = createAsyncThunk(
//   "auth/login",
//   async ({ email, password }: { email: string; password: string }) => {
//     const res = await fetch(`${import.meta.env.VITE_API_URL_API}/login`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       credentials: "include",
//       body: JSON.stringify({ email, password }),
//     });
//     const data = await res.json();
//     console.log("login res", data);

//     return await res.json();
//   }
// );

// // Auth Check
// export const authCheckFunction = createAsyncThunk(
//   "auth/check",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await fetch(`${import.meta.env.VITE_API_URL_API}/authcheck`, {
//         method: "GET",
//         credentials: "include",
//       });

//       if (res.status === 401) {
//         // Try to refresh token
//         const refresh = await fetch(
//           `${import.meta.env.VITE_API_URL_API}/refresh-token`,
//           {
//             method: "POST",
//             credentials: "include",
//           }
//         );

//         if (refresh.ok) {
//           // Retry auth check with new token
//           const retryRes = await fetch(
//             `${import.meta.env.VITE_API_URL_API}/authcheck`,
//             {
//               method: "GET",
//               credentials: "include",
//             }
//           );

//           if (!retryRes.ok) {
//             throw new Error("Not authenticated");
//           }

//           return await retryRes.json();
//         }
//       }

//       if (!res.ok) {
//         throw new Error("Not authenticated");
//       }

//       return await res.json();
//     } catch (error) {
//       return rejectWithValue((error as Error).message);
//     }
//   }
// );

// // User Wishlist
// export const userLike = createAsyncThunk(
//   "user/like",
//   async (productId: string) => {
//     const res = await fetch(
//       `${import.meta.env.VITE_API_URL_API}/user/wishlist`,
//       {
//         method: "POST",
//         body: JSON.stringify({ productId }),
//         credentials: "include",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     return await res.json();
//   }
// );

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       state.error = null;
//       state.success = null;
//     },
//     resetStatus: (state) => {
//       state.success = null;
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Register
//       .addCase(registerFunction.fulfilled, (state, action) => {
//         state.user = action.payload;
//         state.success = action.payload.success;
//         state.error = action.payload.error;
//       })
//       // Login
//       // Login
//       .addCase(loginFunction.fulfilled, (state, action) => {
//         // Transform the backend response to match expected structure
//         state.user = {
//           success: true, // Backend doesn't send this, so we set it
//           data: action.payload.user, // Backend sends user data in 'user' field
//         };
//         state.success = true;
//         state.error = null;
//       })
//       .addCase(loginFunction.rejected, (state, action) => {
//         // Transform the backend response to match expected structure
//         state.user?.success = action.payload;
//       })
//       // Auth Check
//       .addCase(authCheckFunction.fulfilled, (state, action) => {
//         state.user = action.payload;
//       })
//       .addCase(authCheckFunction.rejected, (state) => {
//         state.user = null;
//       })
//       // Verification Email
//       .addCase(verificationEmail.fulfilled, (state, action) => {
//         state.success = action.payload.success;
//         state.error = action.payload.error;
//       })
//       // User Wishlist
//       .addCase(userLike.fulfilled, (state, action) => {
//         if (state.user?.data) {
//           state.user.data.wishlist = action.payload.wishlist || [];
//         }
//       })
//       .addCase(logoutFunction.fulfilled, (state, action) => {
//         state.error = null;
//         state.success = true;
//         state.user = null;
//       });
//   },
// });

// export const { logout, resetStatus } = authSlice.actions;
// export const authReducer = authSlice.reducer;
// Redux Slice (LoginSlice.ts)
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface User {
  id: string | null;
  name: string;
  email: string;
  address: string;
  role: string;
  wishlist: string[];
  createdAt: string | null;
  updatedAt: string | null;
}

interface AuthState {
  user: {
    success: boolean | null;
    data: User;
  } | null;
  success: boolean | null;
  error: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: AuthState = {
  user: null,
  success: null,
  error: null,
  status: "idle",
};

// Verification Email
export const verificationEmail = createAsyncThunk(
  "verificationEmail",
  async ({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) => {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL_API}/verificationemail`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      }
    );
    return await res.json();
  }
);

// Register
// Register
export const registerFunction = createAsyncThunk(
  "auth/register",
  async (
    {
      email,
      password,
      name,
    }: {
      email: string;
      password: string;
      name: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL_API}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password, name }),
      });

      const data = await res.json();

      if (!res.ok) {
        return rejectWithValue(data.message || "Registration failed");
      }

      return data;
    } catch (error) {
      return rejectWithValue("Network error. Please try again.");
    }
  }
);

// Logout
export const logoutFunction = createAsyncThunk("auth/logout", async () => {
  const res = await fetch(`${import.meta.env.VITE_API_URL_API}/logout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  return await res.json();
});

// Login - Fixed the redundant res.json() call
export const loginFunction = createAsyncThunk(
  "auth/login",
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL_API}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.message || "Login failed");
      }

      const data = await res.json();
      console.log("login res", data);
      return data;
    } catch (error) {
      return rejectWithValue("Network error. Please try again.");
    }
  }
);

// Auth Check
export const authCheckFunction = createAsyncThunk(
  "auth/check",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL_API}/authcheck`, {
        method: "GET",
        credentials: "include",
      });

      if (res.status === 401) {
        // Try to refresh token
        const refresh = await fetch(
          `${import.meta.env.VITE_API_URL_API}/refresh-token`,
          {
            method: "POST",
            credentials: "include",
          }
        );

        if (refresh.ok) {
          // Retry auth check with new token
          const retryRes = await fetch(
            `${import.meta.env.VITE_API_URL_API}/authcheck`,
            {
              method: "GET",
              credentials: "include",
            }
          );

          if (!retryRes.ok) {
            throw new Error("Not authenticated");
          }

          return await retryRes.json();
        }
      }

      if (!res.ok) {
        throw new Error("Not authenticated");
      }

      return await res.json();
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

// User Wishlist
export const userLike = createAsyncThunk(
  "user/like",
  async (productId: string) => {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL_API}/user/wishlist`,
      {
        method: "POST",
        body: JSON.stringify({ productId }),
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return await res.json();
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.error = null;
      state.success = null;
    },
    resetStatus: (state) => {
      state.success = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder;
    // Register
    builder
      // Register
      .addCase(registerFunction.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerFunction.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.success = true;
        state.user = {
          success: true,
          data: action.payload.user,
        };
        state.error = null;
      })
      .addCase(registerFunction.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        state.success = false;
      })
      // Login - Fixed to properly handle the response
      .addCase(loginFunction.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginFunction.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Backend returns { message, user } so we need to transform it
        state.user = {
          success: true,
          data: action.payload.user,
        };
        state.success = true;
        state.error = null;
      })
      .addCase(loginFunction.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        state.user = null;
      })
      // Auth Check
      .addCase(authCheckFunction.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(authCheckFunction.rejected, (state) => {
        state.user = null;
      })
      // Verification Email
      .addCase(verificationEmail.fulfilled, (state, action) => {
        state.success = action.payload.success;
        state.error = action.payload.error;
      })
      // User Wishlist
      .addCase(userLike.fulfilled, (state, action) => {
        if (state.user?.data) {
          state.user.data.wishlist = action.payload.wishlist || [];
        }
      })
      .addCase(logoutFunction.fulfilled, (state, action) => {
        state.error = null;
        state.success = true;
        state.user = null;
      });
  },
});

export const { logout, resetStatus } = authSlice.actions;
export const authReducer = authSlice.reducer;
