import React from 'react';

const Projects = () => {
  const projects = [
    { id: 1, name: "Website Redesign", client: "Acme Corp", deadline: "2023-11-15", status: "In Progress" },
    { id: 2, name: "Mobile App API", client: "TechStart", deadline: "2023-11-20", status: "Completed" },
    { id: 3, name: "Dashboard UI", client: "Global Systems", deadline: "2023-12-05", status: "Pending" },
    { id: 4, name: "SEO Optimization", client: "Bakery One", deadline: "2023-12-10", status: "In Progress" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Pending': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">Client Projects</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Project Name</th>
              <th className="px-6 py-4 font-medium">Client</th>
              <th className="px-6 py-4 font-medium">Deadline</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {projects.map((project) => (
              <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-800">{project.name}</td>
                <td className="px-6 py-4 text-gray-600">{project.client}</td>
                <td className="px-6 py-4 text-gray-600">{project.deadline}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Projects;