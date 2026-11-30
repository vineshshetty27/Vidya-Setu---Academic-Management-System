import React from 'react';
import { useAuth } from '../../context/AuthContext';

const AdminHome = () => {
  const { user } = useAuth();

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Welcome, {user?.name}!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Manage Students</h3>
          <p className="text-gray-600 text-sm">Add, edit, or delete student accounts</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Manage Faculty</h3>
          <p className="text-gray-600 text-sm">Add, edit, or delete faculty accounts</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Manage Subjects</h3>
          <p className="text-gray-600 text-sm">Add, edit, or delete subjects and assign faculty</p>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;


