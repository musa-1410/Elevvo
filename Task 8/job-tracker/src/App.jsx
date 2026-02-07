import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalState';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { AddJob } from './pages/AddJob';
import { JobDetails } from './pages/JobDetails';

function App() {
  return (
    <GlobalProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
          <Header />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddJob />} />
            <Route path="/job/:id" element={<JobDetails />} />
          </Routes>
        </div>
      </Router>
    </GlobalProvider>
  );
}

export default App;