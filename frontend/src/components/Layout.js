import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children, role }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = {
    Student: [
      { path: '/student', label: 'Dashboard' },
      { path: '/student/attendance', label: 'Attendance' },
      { path: '/student/assignments', label: 'Assignments' },
      { path: '/student/marks', label: 'IA Marks' },
      { path: '/student/study-tips', label: 'Study Tips' }
    ],
    Faculty: [
      { path: '/faculty', label: 'Dashboard' },
      { path: '/faculty/attendance', label: 'Attendance' },
      { path: '/faculty/assignments', label: 'Assignments' },
      { path: '/faculty/marks', label: 'Marks Entry' }
    ],
    Admin: [
      { path: '/admin', label: 'Dashboard' },
      { path: '/admin/students', label: 'Students' },
      { path: '/admin/faculty', label: 'Faculty' },
      { path: '/admin/subjects', label: 'Subjects' }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold">Vidya Setu</span>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navItems[role]?.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium hover:border-white hover:text-gray-200"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center">
              <span className="mr-4">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;


