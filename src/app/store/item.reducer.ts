import { createAction, createReducer, on, props } from '@ngrx/store';

// Estado inicial: colección de elementos
export interface Item {
  id: number;
  nombre: string;
  votos: number;
}

export const initialState: Item[] = [];

// Actions
export const agregarItem = createAction('[Item] Agregar', props<{ item: Item }>());
export const borrarItem = createAction('[Item] Borrar', props<{ id: number }>());
export const votarFavor = createAction('[Item] Votar Favor', props<{ id: number }>());
export const votarContra = createAction('[Item] Votar Contra', props<{ id: number }>());

// Reducer
export const itemReducer = createReducer(
  initialState,
  on(agregarItem, (state, { item }) => [...state, item]),
  on(borrarItem, (state, { id }) => state.filter(item => item.id !== id)),
  on(votarFavor, (state, { id }) => state.map(item => item.id === id ? { ...item, votos: item.votos + 1 } : item)),
  on(votarContra, (state, { id }) => state.map(item => item.id === id ? { ...item, votos: item.votos - 1 } : item))
);
