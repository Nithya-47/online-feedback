import React, { useState } from 'react';
import AdminResponse from './AdminResponse';

const FeedbackItem = ({ feedback, onRespond }) => {
  const [showResponse, setShowResponse] = useState(false);

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h6><strong>{feedback.name}</strong></h6>
        <p>{feedback.message}</p>

        {feedback.response ? (
          <div className="alert alert-success mt-3">
            <strong>Admin Response:</strong> {feedback.response}
          </div>
        ) : (
          <>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setShowResponse(!showResponse)}
            >
              {showResponse ? 'Cancel' : 'Respond'}
            </button>

            {showResponse && (
              <AdminResponse id={feedback.id} onRespond={onRespond} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default FeedbackItem;
