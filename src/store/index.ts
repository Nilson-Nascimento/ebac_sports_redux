import { configureStore } from '@reduxjs/toolkit'
import carrinhosReducer from './reducers/carrinhos'
import api from '../services/api'

export const store = configureStore({
  reducer: {
    carrinhos: carrinhosReducer,
    [api.reducerPath]: api.reducer
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(api.middleware)
  }
})

export type RootReducer = ReturnType<typeof store.getState>
