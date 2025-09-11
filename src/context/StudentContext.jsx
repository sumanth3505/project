import React, { createContext, useContext, useReducer, useEffect } from 'react';

const saveToStorage = (key, value) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error("Error saving to localStorage", e);
    }
};
const getFromStorage = (key) => {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.error("Error reading from localStorage", e);
        return null;
    }
};

const StudentContext = createContext();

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
    saved: { colleges: [], careers: [], materials: [] },
    careerPath: null
  },
  notifications: [],
  timeline: []
};

function studentReducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      if (action.payload.profile) {
        return { ...state, ...action.payload };
      }
      return state;
    
    case 'UPDATE_PROFILE':
      const updatedProfile = { ...state.profile, ...action.payload };
      saveToStorage('studentProfile', updatedProfile);
      return { ...state, profile: updatedProfile };
    
    case 'SAVE_ITEM':
      const { type, id } = action.payload;
      const currentSaved = [...state.profile.saved[type]];
      const itemIndex = currentSaved.indexOf(id);
      
      if (itemIndex > -1) {
        currentSaved.splice(itemIndex, 1);
      } else {
        currentSaved.push(id);
      }
      
      const newProfileWithSave = {
        ...state.profile,
        saved: { ...state.profile.saved, [type]: currentSaved }
      };
      
      saveToStorage('studentProfile', newProfileWithSave);
      return { ...state, profile: newProfileWithSave };
    
    case 'ADD_NOTIFICATION':
      const newNotifications = [action.payload, ...state.notifications];
      saveToStorage('notifications', newNotifications);
      return { ...state, notifications: newNotifications };
    
    default:
      return state;
  }
}

export function StudentProvider({ children }) {
  const [state, dispatch] = useReducer(studentReducer, initialState);

  useEffect(() => {
    const profile = getFromStorage('studentProfile');
    const notifications = getFromStorage('notifications') || [];
    const timeline = getFromStorage('timeline') || [];
    
    if (profile) {
        dispatch({
            type: 'LOAD_DATA',
            payload: { profile, notifications, timeline }
        });
    }
  }, []);

  return (
    <StudentContext.Provider value={{ state, dispatch }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within StudentProvider');
  }
  return context;
}