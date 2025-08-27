import React from 'react';
import FeedbackItem from './FeedbackItem';

const FeedbackList = ({ feedbacks, onRespond }) => {
  return (
    <div className="feedback-list">
      <h4 className="mb-3">📬 All Feedback</h4>
      {feedbacks.length === 0 ? (
        <p className="text-muted">No feedback submitted yet.</p>
      ) : (
        feedbacks.map(feedback => (
          <FeedbackItem
            key={feedback.id}
            feedback={feedback}
            onRespond={onRespond}
          />
        ))
      )}
    </div>
  );
};

export default FeedbackList;
