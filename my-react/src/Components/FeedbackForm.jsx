import React, { useState } from 'react';

const FeedbackForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!name || !message) return;
    onSubmit({ id: Date.now(), name, message, response: '' });
    setName('');
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <h4 className="mb-3">📝 Submit Feedback</h4>
      <div className="form-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
      <div className="form-group mb-3">
        <textarea
          className="form-control"
          placeholder="Your Feedback or Complaint"
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={4}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary w-100">Submit</button>
    </form>
  );
};

export default FeedbackForm;
