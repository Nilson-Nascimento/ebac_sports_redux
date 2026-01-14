import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Produto } from '../App'

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-ebac.vercel.app/api/ebac_sports'
  }),

  endpoints: (builder) => ({
    getProdutos: builder.query<Produto[], void>({
      query: () => ({
        url: '',
        method: 'GET'
      })
    })
  })
})

export const { useGetProdutosQuery } = api
export default api
