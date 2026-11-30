import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import StudentHome from '../components/student/StudentHome';
import StudentAttendance from '../components/student/StudentAttendance';
import StudentAssignments from '../components/student/StudentAssignments';
import StudentMarks from '../components/student/StudentMarks';
import StudyTips from '../components/student/StudyTips';
import { useAuth } from '../context/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();

  if (user?.role !== 'Student') {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout role="Student">
      <Routes>
        <Route path="/" element={<StudentHome />} />
        <Route path="/attendance" element={<StudentAttendance />} />
        <Route path="/assignments" element={<StudentAssignments />} />
        <Route path="/marks" element={<StudentMarks />} />
        <Route path="/study-tips" element={<StudyTips />} />
      </Routes>
    </Layout>
  );
};

export default StudentDashboard;


