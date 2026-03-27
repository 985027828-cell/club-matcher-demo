import { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  userInputs: null,
  profile: null,
  matchedClubs: [],
  favorites: new Set(),
  registrations: new Set(),
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INPUTS':
      return { ...state, userInputs: action.payload }
    case 'SET_PROFILE':
      return { ...state, profile: action.payload }
    case 'SET_MATCHED':
      return { ...state, matchedClubs: action.payload }
    case 'TOGGLE_FAV': {
      const next = new Set(state.favorites)
      next.has(action.payload) ? next.delete(action.payload) : next.add(action.payload)
      return { ...state, favorites: next }
    }
    case 'REGISTER':
      return { ...state, registrations: new Set(state.registrations).add(action.payload) }
    case 'RESET':
      return { ...initialState, favorites: new Set(), registrations: new Set() }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
