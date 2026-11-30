import React from 'react';
import { useAuth } from '../../context/AuthContext';

const StudentHome = () => {
  const { user } = useAuth();

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Welcome, {user?.name}!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Attendance</h3>
          <p className="text-gray-600 text-sm">View your attendance by subject</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Assignments</h3>
          <p className="text-gray-600 text-sm">View and submit assignments</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">IA Marks</h3>
          <p className="text-gray-600 text-sm">Check your internal assessment marks</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Study Tips</h3>
          <p className="text-gray-600 text-sm">Get AI-powered study recommendations</p>
        </div>
      </div>
    </div>
  );
};

export default StudentHome;


