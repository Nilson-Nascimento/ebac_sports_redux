import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { Produto } from '../../App'

type CarrinhoState = {
  itens: Produto[]
}

const initialState: CarrinhoState = {
  itens: []
}

const carrinhosSlice = createSlice({
  name: 'carrinhos',
  initialState,
  reducers: {
    adicionarItem: (state, action: PayloadAction<Produto>) => {
      // state.itens.push(action.payload)
      const produtos = action.payload

      if (!state.itens.find((p) => p.id === produtos.id)) {
        state.itens.push(produtos)
      }
    }
  }
})

export const { adicionarItem } = carrinhosSlice.actions
export default carrinhosSlice.reducer
// function adicionarAoCarrinho(produto: Produto) {
//   if (carrinho.find((p) => p.id === produto.id)) {
//     alert('Item já adicionado')
//   } else {
//     setCarrinho([...carrinho, produto])
//   }
// }
