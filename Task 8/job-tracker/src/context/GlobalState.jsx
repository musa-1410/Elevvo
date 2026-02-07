import React, { createContext, useReducer, useEffect } from 'react';

// Initial State
const initialState = {
  jobs: JSON.parse(localStorage.getItem('job-tracker-data')) || []
};

// Create Context
export const GlobalContext = createContext(initialState);

// Reducer
const AppReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_JOB':
      return { ...state, jobs: [action.payload, ...state.jobs] };
    case 'EDIT_JOB':
      const updatedJobs = state.jobs.map(job => 
        job.id === action.payload.id ? action.payload : job
      );
      return { ...state, jobs: updatedJobs };
    case 'DELETE_JOB':
      return { ...state, jobs: state.jobs.filter(job => job.id !== action.payload) };
    case 'IMPORT_JOBS':
      return { ...state, jobs: action.payload };
    default:
      return state;
  }
};

// Provider Component
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Sync to LocalStorage whenever 'state.jobs' changes
  useEffect(() => {
    localStorage.setItem('job-tracker-data', JSON.stringify(state.jobs));
  }, [state.jobs]);

  // Actions
  function addJob(job) {
    dispatch({ type: 'ADD_JOB', payload: job });
  }

  function editJob(job) {
    dispatch({ type: 'EDIT_JOB', payload: job });
  }

  function deleteJob(id) {
    dispatch({ type: 'DELETE_JOB', payload: id });
  }

  function importJobs(jobsList) {
    dispatch({ type: 'IMPORT_JOBS', payload: jobsList });
  }

  return (
    <GlobalContext.Provider value={{
      jobs: state.jobs,
      addJob,
      editJob,
      deleteJob,
      importJobs
    }}>
      {children}
    </GlobalContext.Provider>
  );
};