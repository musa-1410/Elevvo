import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-slate-900 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Briefcase className="text-blue-400" />
          JobTracker
        </Link>
        <nav>
          <Link to="/" className="mr-4 hover:text-blue-300">Dashboard</Link>
          <Link to="/add" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">
            + Add Job
          </Link>
        </nav>
      </div>
    </header>
  );
};