import React, { useState } from 'react';
import Header from './Components/Header';
import FeedbackForm from './Components/FeedbackForm';
import FeedbackList from './Components/FeedbackList';

const App = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (feedback) => {
    setFeedbacks([...feedbacks, feedback]);
  };

  const respondToFeedback = (id, response) => {
    const updated = feedbacks.map(f =>
      f.id === id ? { ...f, response } : f
    );
    setFeedbacks(updated);
  };

  return (
    <div className="container py-4">
      <Header />
      <div className="row mt-4">
        <div className="col-md-6">
          <FeedbackForm onSubmit={addFeedback} />
        </div>
        <div className="col-md-6">
          <FeedbackList feedbacks={feedbacks} onRespond={respondToFeedback} />
        </div>
      </div>
    </div>
  );
};

export default App;
