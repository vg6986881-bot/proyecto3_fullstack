
import { createReducer, on } from '@ngrx/store';
import { readNow } from './actions';

export const initialState = { reading: [] };

export const reducer = createReducer(
  initialState,
  on(readNow, (state, { item }) => ({
    ...state,
    reading: [...state.reading, item]
  }))
);
