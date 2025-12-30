// src/reducer/scopeReducer.js

export const initialState = {
  input: '',
  status: 'IDLE',
  error: null,
  contract: null,
  zod: null,
  mockData: null, // New State Field
  checklist: [],
};

export const ACTIONS = {
  SET_INPUT: 'SET_INPUT',
  ANALYZE: 'ANALYZE',
  RESET: 'RESET',
};

export const scopeReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_INPUT:
      return { 
        ...state, 
        input: action.payload,
        status: state.status === 'SUCCESS' ? 'IDLE' : state.status 
      };

    case ACTIONS.ANALYZE:
      // Destructure new mockData field
      const { success, error, contract, zod, checklist, mockData } = action.payload;
      if (success) {
        return {
          ...state,
          status: 'SUCCESS',
          error: null,
          contract,
          zod,
          mockData, // Store it
          checklist,
        };
      } else {
        return {
          ...state,
          status: 'ERROR',
          error,
          contract: null,
          zod: null,
          mockData: null,
          checklist: [],
        };
      }

    case ACTIONS.RESET:
      return { ...initialState };

    default:
      return state;
  }
};