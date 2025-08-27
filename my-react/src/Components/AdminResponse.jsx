import React, { useState } from 'react';

const AdminResponse = ({ id, onRespond }) => {
  const [response, setResponse] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!response) return;
    onRespond(id, response);
    setResponse('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <textarea
        className="form-control mb-2"
        placeholder="Write admin response..."
        rows={2}
        value={response}
        onChange={e => setResponse(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-sm btn-success">Submit</button>
    </form>
  );
};

export default AdminResponse;
