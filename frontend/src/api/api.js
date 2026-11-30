import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Auth
  login: (email, password) => axios.post(`${API_BASE_URL}/auth/login`, { email, password }),
  getCurrentUser: () => axios.get(`${API_BASE_URL}/auth/me`),

  // Users
  getUsers: (role) => axios.get(`${API_BASE_URL}/users`, { params: { role } }),
  getUser: (id) => axios.get(`${API_BASE_URL}/users/${id}`),
  createUser: (data) => axios.post(`${API_BASE_URL}/users`, data),
  updateUser: (id, data) => axios.put(`${API_BASE_URL}/users/${id}`, data),
  deleteUser: (id) => axios.delete(`${API_BASE_URL}/users/${id}`),

  // Subjects
  getSubjects: () => axios.get(`${API_BASE_URL}/subjects`),
  getSubject: (id) => axios.get(`${API_BASE_URL}/subjects/${id}`),
  createSubject: (data) => axios.post(`${API_BASE_URL}/subjects`, data),
  updateSubject: (id, data) => axios.put(`${API_BASE_URL}/subjects/${id}`, data),
  deleteSubject: (id) => axios.delete(`${API_BASE_URL}/subjects/${id}`),

  // Attendance
  getStudentAttendance: (studentId, subjectId) =>
    axios.get(`${API_BASE_URL}/attendance/student/${studentId}`, { params: { subjectId } }),
  getSubjectAttendance: (subjectId, date) =>
    axios.get(`${API_BASE_URL}/attendance/subject/${subjectId}`, { params: { date } }),
  markAttendance: (data) => axios.post(`${API_BASE_URL}/attendance`, data),

  // Assignments
  getAssignments: (subjectId, studentId) =>
    axios.get(`${API_BASE_URL}/assignments`, { params: { subjectId, studentId } }),
  getAssignment: (id) => axios.get(`${API_BASE_URL}/assignments/${id}`),
  createAssignment: (data) => axios.post(`${API_BASE_URL}/assignments`, data),
  submitAssignment: (id, data) => axios.post(`${API_BASE_URL}/assignments/${id}/submit`, data),
  deleteAssignment: (id) => axios.delete(`${API_BASE_URL}/assignments/${id}`),

  // Marks
  getStudentMarks: (studentId, subjectId) =>
    axios.get(`${API_BASE_URL}/marks/student/${studentId}`, { params: { subjectId } }),
  getSubjectMarks: (subjectId) => axios.get(`${API_BASE_URL}/marks/subject/${subjectId}`),
  createOrUpdateMarks: (data) => axios.post(`${API_BASE_URL}/marks`, data),
  deleteMarks: (id) => axios.delete(`${API_BASE_URL}/marks/${id}`)
};


