import React, { useState, useEffect } from 'react';
import { api } from '../../api/api';
import { useAuth } from '../../context/AuthContext';

const FacultyMarks = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSubjects();
    fetchStudents();
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      fetchMarks();
    }
  }, [selectedSubject]);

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

  const fetchStudents = async () => {
    try {
      const response = await api.getUsers('Student');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const fetchMarks = async () => {
    setLoading(true);
    try {
      const response = await api.getSubjectMarks(selectedSubject);
      const marksMap = {};
      response.data.forEach((mark) => {
        marksMap[mark.studentId._id] = {
          marks: mark.marks,
          maxMarks: mark.maxMarks,
          id: mark._id
        };
      });
      setMarks(marksMap);
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarksChange = (studentId, value) => {
    setMarks({
      ...marks,
      [studentId]: {
        ...marks[studentId],
        marks: parseInt(value) || 0
      }
    });
  };

  const handleMaxMarksChange = (studentId, value) => {
    setMarks({
      ...marks,
      [studentId]: {
        ...marks[studentId],
        maxMarks: parseInt(value) || 100
      }
    });
  };

  const handleSubmit = async (studentId) => {
    setLoading(true);
    try {
      const studentMarks = marks[studentId];
      if (!studentMarks || studentMarks.marks === undefined) {
        alert('Please enter marks');
        return;
      }

      await api.createOrUpdateMarks({
        studentId,
        subjectId: selectedSubject,
        marks: studentMarks.marks,
        maxMarks: studentMarks.maxMarks || 100
      });
      alert('Marks saved successfully!');
      fetchMarks();
    } catch (error) {
      alert('Error saving marks: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Enter IA Marks</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-6">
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

      {selectedSubject && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Student Marks</h2>
          </div>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="divide-y divide-gray-200">
              {students.map((student) => {
                const studentMarks = marks[student._id] || { marks: '', maxMarks: 100 };
                
                return (
                  <div key={student._id} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-500">{student.email}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Marks</label>
                          <input
                            type="number"
                            value={studentMarks.marks}
                            onChange={(e) => handleMarksChange(student._id, e.target.value)}
                            min="0"
                            className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Max</label>
                          <input
                            type="number"
                            value={studentMarks.maxMarks}
                            onChange={(e) => handleMaxMarksChange(student._id, e.target.value)}
                            min="1"
                            className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                        <button
                          onClick={() => handleSubmit(student._id)}
                          disabled={loading}
                          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FacultyMarks;


