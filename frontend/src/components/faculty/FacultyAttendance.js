import React, { useState, useEffect } from 'react';
import { api } from '../../api/api';
import { useAuth } from '../../context/AuthContext';

const FacultyAttendance = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      fetchAttendance();
    }
  }, [selectedSubject, selectedDate]);

  const fetchSubjects = async () => {
    try {
      const response = await api.getSubjects();
      const mySubjects = response.data.filter(sub => sub.assignedFaculty._id === user.id);
      setSubjects(mySubjects);
      if (mySubjects.length > 0) {
        setSelectedSubject(mySubjects[0]._id);
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await api.getSubjectAttendance(selectedSubject, selectedDate);
      const attendanceMap = {};
      response.data.forEach((record) => {
        attendanceMap[record.studentId._id] = record.status;
      });
      setAttendance(attendanceMap);
      
      // Get all students for this subject
      const studentsResponse = await api.getUsers('Student');
      setStudents(studentsResponse.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const promises = students.map(student => {
        const status = attendance[student._id] || 'Absent';
        return api.markAttendance({
          studentId: student._id,
          subjectId: selectedSubject,
          date: selectedDate,
          status
        });
      });
      
      await Promise.all(promises);
      alert('Attendance marked successfully!');
      fetchAttendance();
    } catch (error) {
      alert('Error marking attendance: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Mark Attendance</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Subject
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select a subject</option>
              {subjects.map((subject) => (
                <option key={subject._id} value={subject._id}>
                  {subject.subjectName} ({subject.code})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {selectedSubject && students.length > 0 && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Student Attendance</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {students.map((student) => (
              <div key={student._id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-500">{student.email}</p>
                </div>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={`attendance-${student._id}`}
                      value="Present"
                      checked={attendance[student._id] === 'Present'}
                      onChange={() => handleAttendanceChange(student._id, 'Present')}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Present</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={`attendance-${student._id}`}
                      value="Absent"
                      checked={attendance[student._id] === 'Absent' || !attendance[student._id]}
                      onChange={() => handleAttendanceChange(student._id, 'Absent')}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Absent</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Attendance'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyAttendance;


