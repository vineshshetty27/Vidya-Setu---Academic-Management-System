import React from 'react';

const StudyTips = () => {
  const tips = [
    {
      title: "Active Recall",
      description: "Test yourself regularly on the material you've learned instead of just re-reading. This strengthens memory retention.",
      video: "https://www.youtube.com/results?search_query=active+recall+study+technique"
    },
    {
      title: "Spaced Repetition",
      description: "Review material at increasing intervals over time. This technique helps move information from short-term to long-term memory.",
      video: "https://www.youtube.com/results?search_query=spaced+repetition+study+method"
    },
    {
      title: "Pomodoro Technique",
      description: "Study for 25 minutes, then take a 5-minute break. After four cycles, take a longer break. This helps maintain focus.",
      video: "https://www.youtube.com/results?search_query=pomodoro+technique+study"
    },
    {
      title: "Mind Mapping",
      description: "Create visual diagrams to organize information. This helps you see connections between concepts and improves recall.",
      video: "https://www.youtube.com/results?search_query=mind+mapping+study+technique"
    },
    {
      title: "Teach Someone",
      description: "Explain concepts to others (or yourself). Teaching forces you to organize your thoughts and identify knowledge gaps.",
      video: "https://www.youtube.com/results?search_query=Feynman+technique+study+method"
    },
    {
      title: "Practice Problems",
      description: "Solve practice problems regularly. Active problem-solving is more effective than passive reading for understanding.",
      video: "https://www.youtube.com/results?search_query=how+to+solve+practice+problems+effectively"
    }
  ];

  const resources = [
    {
      title: "Khan Academy",
      description: "Free online courses and practice exercises across many subjects.",
      link: "https://www.khanacademy.org"
    },
    {
      title: "Coursera",
      description: "Access courses from top universities and organizations.",
      link: "https://www.coursera.org"
    },
    {
      title: "Cram Fighter",
      description: "Create personalized study schedules for exams.",
      link: "https://www.cramfighter.com"
    }
  ];

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">AI Study Tips</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Effective Study Techniques</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">{tip.title}</h3>
              <p className="text-gray-700 mb-4">{tip.description}</p>
              <a
                href={tip.video}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Watch Video Tutorial →
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recommended Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{resource.description}</p>
              <a
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
              >
                Visit Website →
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">General Study Tips</h3>
        <ul className="list-disc list-inside space-y-2 text-blue-800">
          <li>Create a dedicated study space free from distractions</li>
          <li>Set specific goals for each study session</li>
          <li>Take regular breaks to avoid burnout</li>
          <li>Get enough sleep - it's crucial for memory consolidation</li>
          <li>Stay hydrated and eat nutritious meals</li>
          <li>Use multiple senses when learning (read, write, listen, speak)</li>
          <li>Join study groups for collaborative learning</li>
          <li>Review your notes within 24 hours of class</li>
        </ul>
      </div>
    </div>
  );
};

export default StudyTips;


