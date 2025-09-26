import { useReducer } from 'react';

const initialState = { items: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return { items: state.items + 1 };
    case 'remove':
      return { items: state.items - 1 };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <p>Itens no carrinho: {state.items}</p>
      <button onClick={() => dispatch({ type: 'add' })}>Adicionar</button>
      <button onClick={() => dispatch({ type: 'remove' })}>Remover</button>
    </div>
  );
}
