import React, { useState, useEffect } from 'react';
import { api } from '../../api/api';
import { useAuth } from '../../context/AuthContext';

const StudentMarks = () => {
  const { user } = useAuth();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [averages, setAverages] = useState({});
  const [warnings, setWarnings] = useState([]);

  useEffect(() => {
    fetchMarks();
  }, []);

  useEffect(() => {
    calculateAverages();
  }, [marks]);

  useEffect(() => {
    checkWarnings();
  }, [marks, averages]);

  const fetchMarks = async () => {
    try {
      const response = await api.getStudentMarks(user.id);
      setMarks(response.data);
      
      // Calculate averages for each subject
      const subjectsMap = {};
      response.data.forEach((mark) => {
        const subId = mark.subjectId._id;
        if (!subjectsMap[subId]) {
          subjectsMap[subId] = [];
        }
        subjectsMap[subId].push(mark);
      });

      const avgPromises = Object.keys(subjectsMap).map(async (subId) => {
        try {
          const subResponse = await api.getSubjectMarks(subId);
          const allMarks = subResponse.data;
          if (allMarks.length > 0) {
            const total = allMarks.reduce((sum, m) => sum + m.marks, 0);
            const average = total / allMarks.length;
            return { subId, average };
          }
        } catch (error) {
          console.error('Error fetching subject marks:', error);
        }
        return null;
      });

      const avgResults = await Promise.all(avgPromises);
      const avgMap = {};
      avgResults.forEach((result) => {
        if (result) {
          avgMap[result.subId] = result.average;
        }
      });
      setAverages(avgMap);
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAverages = () => {
    // Already calculated in fetchMarks
  };

  const checkWarnings = () => {
    const warningList = marks.filter((mark) => {
      const subjectId = mark.subjectId._id;
      const average = averages[subjectId];
      if (average !== undefined) {
        return mark.marks < average;
      }
      return false;
    });
    setWarnings(warningList);
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">IA Marks</h1>
      
      {warnings.length > 0 && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium">Warning: Below Average Marks</h3>
              <div className="mt-2 text-sm">
                {warnings.map((mark) => {
                  const avg = averages[mark.subjectId._id];
                  return (
                    <p key={mark._id}>
                      Your marks in <strong>{mark.subjectId.subjectName}</strong> ({mark.marks}) 
                      are below the class average ({avg.toFixed(2)}). Please focus on improving.
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {marks.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <p className="text-gray-600">No marks found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Marks
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Max Marks
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Percentage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Class Average
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {marks.map((mark) => {
                const percentage = ((mark.marks / mark.maxMarks) * 100).toFixed(2);
                const average = averages[mark.subjectId._id];
                const belowAverage = average !== undefined && mark.marks < average;
                
                return (
                  <tr key={mark._id} className={belowAverage ? 'bg-red-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {mark.subjectId.subjectName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {mark.subjectId.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {mark.marks}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {mark.maxMarks}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {percentage}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {average !== undefined ? average.toFixed(2) : 'N/A'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentMarks;


