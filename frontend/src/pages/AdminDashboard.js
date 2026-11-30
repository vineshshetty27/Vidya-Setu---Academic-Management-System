import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import AdminHome from '../components/admin/AdminHome';
import AdminStudents from '../components/admin/AdminStudents';
import AdminFaculty from '../components/admin/AdminFaculty';
import AdminSubjects from '../components/admin/AdminSubjects';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();

  if (user?.role !== 'Admin') {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout role="Admin">
      <Routes>
        <Route path="/" element={<AdminHome />} />
        <Route path="/students" element={<AdminStudents />} />
        <Route path="/faculty" element={<AdminFaculty />} />
        <Route path="/subjects" element={<AdminSubjects />} />
      </Routes>
    </Layout>
  );
};

export default AdminDashboard;


