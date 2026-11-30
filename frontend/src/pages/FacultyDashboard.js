import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import FacultyHome from '../components/faculty/FacultyHome';
import FacultyAttendance from '../components/faculty/FacultyAttendance';
import FacultyAssignments from '../components/faculty/FacultyAssignments';
import FacultyMarks from '../components/faculty/FacultyMarks';
import { useAuth } from '../context/AuthContext';

const FacultyDashboard = () => {
  const { user } = useAuth();

  if (user?.role !== 'Faculty') {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout role="Faculty">
      <Routes>
        <Route path="/" element={<FacultyHome />} />
        <Route path="/attendance" element={<FacultyAttendance />} />
        <Route path="/assignments" element={<FacultyAssignments />} />
        <Route path="/marks" element={<FacultyMarks />} />
      </Routes>
    </Layout>
  );
};

export default FacultyDashboard;


