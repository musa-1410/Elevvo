import React, { useContext, useState, useEffect } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { useParams, useNavigate } from 'react-router-dom';

export const JobDetails = () => {
  const { id } = useParams();
  const { jobs, editJob, deleteJob } = useContext(GlobalContext);
  const navigate = useNavigate();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ company: '', title: '', status: '', date: '', notes: '' });

  // Load job data on mount
  useEffect(() => {
    const job = jobs.find(job => job.id === Number(id));
    if (job) setFormData(job);
    else navigate('/'); // Redirect if not found
  }, [id, jobs, navigate]);

  const handleUpdate = (e) => {
    e.preventDefault();
    editJob(formData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if(confirm("Are you sure you want to delete this?")) {
      deleteJob(Number(id));
      navigate('/');
    }
  };

  if (!formData.id) return <p className="p-8">Loading...</p>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-800 mb-4">← Back to Dashboard</button>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {isEditing ? 'Edit Job' : formData.company}
          </h1>
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(!isEditing)} className="text-blue-600 font-medium hover:underline">
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
            {!isEditing && (
              <button onClick={handleDelete} className="text-red-500 font-medium hover:underline">Delete</button>
            )}
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleUpdate} className="space-y-4">
             {/* Edit Form - Similar fields to AddJob */}
             <input type="text" className="w-full p-2 border rounded" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} />
             <input type="text" className="w-full p-2 border rounded" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
             <select className="w-full p-2 border rounded" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
             </select>
             <textarea className="w-full p-2 border rounded" rows="4" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} />
             <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Save Changes</button>
          </form>
        ) : (
          <div className="space-y-4">
            <div><h3 className="text-sm text-gray-500 uppercase">Job Title</h3><p className="text-lg font-medium">{formData.title}</p></div>
            <div><h3 className="text-sm text-gray-500 uppercase">Status</h3><p className="text-lg font-medium text-blue-600">{formData.status}</p></div>
            <div><h3 className="text-sm text-gray-500 uppercase">Applied Date</h3><p className="text-lg font-medium">{formData.date}</p></div>
            <div><h3 className="text-sm text-gray-500 uppercase">Notes</h3><p className="text-gray-700 whitespace-pre-wrap">{formData.notes || "No notes added."}</p></div>
          </div>
        )}
      </div>
    </div>
  );
};