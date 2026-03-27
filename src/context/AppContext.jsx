import { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const STORAGE_KEY = 'club_matcher_state'

const initialState = {
  userInputs: null,
  profile: null,
  matchedClubs: [],
  favorites: [],
  registrations: [],
  hasCompletedAssessment: false,
  assessmentTime: null,
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return { ...initialState, ...parsed }
    }
  } catch {}
  return initialState
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function reducer(state, action) {
  let next
  switch (action.type) {
    case 'SET_INPUTS':
      next = { ...state, userInputs: action.payload }
      break
    case 'SET_PROFILE':
      next = { ...state, profile: action.payload }
      break
    case 'SET_MATCHED':
      next = {
        ...state,
        matchedClubs: action.payload,
        hasCompletedAssessment: true,
        assessmentTime: new Date().toISOString(),
      }
      break
    case 'TOGGLE_FAV': {
      const id = action.payload
      const has = state.favorites.includes(id)
      next = { ...state, favorites: has ? state.favorites.filter(x => x !== id) : [...state.favorites, id] }
      break
    }
    case 'REGISTER': {
      const id = action.payload
      if (state.registrations.includes(id)) return state
      next = { ...state, registrations: [...state.registrations, id] }
      break
    }
    case 'RESET':
      next = { ...initialState }
      break
    default:
      return state
  }
  saveState(next)
  return next
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, loadState)

  useEffect(() => { saveState(state) }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
