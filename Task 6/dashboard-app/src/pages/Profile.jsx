import React from 'react';

const Profile = () => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Settings</h2>
      
      <form className="space-y-6">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-2xl text-slate-500 font-bold">
            JD
          </div>
          <button type="button" className="text-blue-600 hover:underline text-sm font-medium">
            Change Avatar
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">First Name</label>
            <input 
              type="text" 
              defaultValue="John"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Last Name</label>
            <input 
              type="text" 
              defaultValue="Doe"
              className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email Address</label>
          <input 
            type="email" 
            defaultValue="john.doe@example.com"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Role</label>
          <input 
            type="text" 
            defaultValue="Senior Freelancer"
            disabled
            className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-500"
          />
        </div>

        <div className="pt-4">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;