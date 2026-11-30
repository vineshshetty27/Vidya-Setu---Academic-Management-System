import React from 'react';
import { useAuth } from '../../context/AuthContext';

const FacultyHome = () => {
  const { user } = useAuth();

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Welcome, {user?.name}!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Mark Attendance</h3>
          <p className="text-gray-600 text-sm">Record attendance for your students by subject and date</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Create Assignments</h3>
          <p className="text-gray-600 text-sm">Create and manage assignments for your subjects</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Enter Marks</h3>
          <p className="text-gray-600 text-sm">Enter and update IA marks for students</p>
        </div>
      </div>
    </div>
  );
};

export default FacultyHome;


