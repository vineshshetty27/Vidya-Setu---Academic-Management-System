import React, { useState, useEffect } from 'react';
import { api } from '../../api/api';
import { useAuth } from '../../context/AuthContext';

const StudentAssignments = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState({});

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await api.getAssignments(null, user.id);
      setAssignments(response.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (assignmentId, text) => {
    setSubmitting({ ...submitting, [assignmentId]: true });
    try {
      await api.submitAssignment(assignmentId, { text });
      fetchAssignments();
      alert('Assignment submitted successfully!');
    } catch (error) {
      alert('Error submitting assignment: ' + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting({ ...submitting, [assignmentId]: false });
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Assignments</h1>
      
      {assignments.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <p className="text-gray-600">No assignments found.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {assignments.map((assignment) => {
            const submission = assignment.submissions.find(
              (sub) => sub.studentId._id === user.id
            );
            
            return (
              <div key={assignment._id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Subject: {assignment.subjectId.subjectName} ({assignment.subjectId.code})
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Created: {new Date(assignment.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {submission && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Submitted
                    </span>
                  )}
                </div>
                
                {assignment.description && (
                  <p className="text-gray-700 mb-4">{assignment.description}</p>
                )}
                
                {submission ? (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-700 mb-2">Your Submission:</p>
                    <p className="text-gray-600">{submission.text || 'File uploaded'}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      Submitted: {new Date(submission.submittedAt).toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <textarea
                      id={`textarea-${assignment._id}`}
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="Enter your submission text here..."
                    />
                    <button
                      onClick={() => {
                        const text = document.getElementById(`textarea-${assignment._id}`).value;
                        if (text.trim()) {
                          handleSubmit(assignment._id, text);
                        } else {
                          alert('Please enter submission text');
                        }
                      }}
                      disabled={submitting[assignment._id]}
                      className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                    >
                      {submitting[assignment._id] ? 'Submitting...' : 'Submit Assignment'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentAssignments;


