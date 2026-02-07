import React, { useContext, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalState';
import { Download, Upload, Trash2 } from 'lucide-react';

export const Dashboard = () => {
  const { jobs, importJobs, deleteJob } = useContext(GlobalContext);
  const fileInputRef = useRef(null);

  // --- BONUS: Export Function ---
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jobs));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "my_jobs.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  // --- BONUS: Import Function ---
  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const fileReader = new FileReader();
    fileReader.readAsText(e.target.files[0], "UTF-8");
    fileReader.onload = (e) => {
      try {
        const parsedData = JSON.parse(e.target.result);
        if (Array.isArray(parsedData)) {
          importJobs(parsedData);
          alert("Jobs imported successfully!");
        } else {
          alert("Invalid file format.");
        }
      } catch (err) {
        alert("Error reading file.");
      }
    };
  };

  // Status Badge Helper
  const getStatusColor = (status) => {
    switch(status) {
      case 'Offer': return 'bg-green-100 text-green-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      case 'Interviewing': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* Action Bar */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">My Applications ({jobs.length})</h1>
        <div className="flex gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium">
            <Download size={16} /> Export
          </button>
          <button onClick={handleImportClick} className="flex items-center gap-2 px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium">
            <Upload size={16} /> Import
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".json" 
          />
        </div>
      </div>

      {/* Grid Layout */}
      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map(job => (
            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-gray-800">{job.company}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>
              <p className="text-gray-600 font-medium mb-4">{job.title}</p>
              <div className="text-sm text-gray-400 mb-4">Applied: {job.date}</div>
              
              <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                <Link to={`/job/${job.id}`} className="text-blue-600 text-sm font-medium hover:underline">
                  View Details
                </Link>
                <button onClick={() => deleteJob(job.id)} className="text-red-400 hover:text-red-600">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">No applications tracked yet.</p>
          <Link to="/add" className="text-blue-600 font-medium hover:underline">Add your first job</Link>
        </div>
      )}
    </div>
  );
};