import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web

// ----------------------------------------------------------------------
// Placeholder for your actual reducers (You will need to create this)
// ----------------------------------------------------------------------
// Create a temporary placeholder root reducer
const placeholderReducer = (state = { value: 0 }, action) => {
    switch (action.type) {
        case 'increment':
            return { ...state, value: state.value + 1 };
        default:
            return state;
    }
};
const rootReducer = combineReducers({
    data: placeholderReducer,
    // Add your actual reducers here (e.g., user: userReducer, interview: interviewReducer)
});
// ----------------------------------------------------------------------

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  // whitelist: ['someSlice'], // Optional: state slices you want to persist
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// ** FIX: These are now NAMED exports, resolving your compilation errors **
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Configure Redux-Persist non-serializable checks
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
