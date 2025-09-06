import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { getFromStorage, saveToStorage } from '../utils/storage'

const StudentContext = createContext()

const initialState = {
  profile: {
    name: '',
    age: '',
    gender: '',
    classLevel: '10',
    location: { state: '', city: '' },
    interests: [],
    streamsRanked: [],
    quizScore: { aptitude: 0, interests: [] },
    saved: { colleges: [], careers: [], materials: [] }
  },
  notifications: [],
  timeline: []
}

function studentReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return { ...state, ...action.payload }
    
    case 'UPDATE_PROFILE':
      const updatedProfile = { ...state.profile, ...action.payload }
      saveToStorage('studentProfile', updatedProfile)
      return { ...state, profile: updatedProfile }
    
    case 'SAVE_ITEM':
      const { type, id } = action.payload
      const currentSaved = [...state.profile.saved[type]]
      const itemIndex = currentSaved.indexOf(id)
      
      if (itemIndex > -1) {
        currentSaved.splice(itemIndex, 1)
      } else {
        currentSaved.push(id)
      }
      
      const newProfile = {
        ...state.profile,
        saved: { ...state.profile.saved, [type]: currentSaved }
      }
      
      saveToStorage('studentProfile', newProfile)
      return { ...state, profile: newProfile }
    
    case 'ADD_NOTIFICATION':
      const newNotifications = [action.payload, ...state.notifications]
      saveToStorage('notifications', newNotifications)
      return { ...state, notifications: newNotifications }
    
    case 'MARK_NOTIFICATION_READ':
      const updatedNotifications = state.notifications.map(notif =>
        notif.id === action.payload ? { ...notif, read: true } : notif
      )
      saveToStorage('notifications', updatedNotifications)
      return { ...state, notifications: updatedNotifications }
    
    case 'ADD_TIMELINE_ITEM':
      const newTimeline = [...state.timeline, { ...action.payload, id: Date.now() }]
      saveToStorage('timeline', newTimeline)
      return { ...state, timeline: newTimeline }
    
    case 'UPDATE_TIMELINE_ITEM':
      const updatedTimeline = state.timeline.map(item =>
        item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
      )
      saveToStorage('timeline', updatedTimeline)
      return { ...state, timeline: updatedTimeline }
    
    default:
      return state
  }
}

export function StudentProvider({ children }) {
  const [state, dispatch] = useReducer(studentReducer, initialState)

  useEffect(() => {
    // Load data from localStorage on mount
    const profile = getFromStorage('studentProfile') || initialState.profile
    const notifications = getFromStorage('notifications') || []
    const timeline = getFromStorage('timeline') || []
    
    dispatch({
      type: 'LOAD_DATA',
      payload: { profile, notifications, timeline }
    })
  }, [])

  return (
    <StudentContext.Provider value={{ state, dispatch }}>
      {children}
    </StudentContext.Provider>
  )
}

export function useStudent() {
  const context = useContext(StudentContext)
  if (!context) {
    throw new Error('useStudent must be used within StudentProvider')
  }
  return context
}