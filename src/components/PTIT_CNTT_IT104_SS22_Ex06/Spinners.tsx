import React from 'react';
import { Spinner } from 'react-bootstrap';

function Spinners() {
  return (
    <div className="d-flex flex-column gap-3 align-items-center mt-4">
      <Spinner animation="border" role="status" variant="primary">
        <span className="visually-hidden">Loading...</span>
      </Spinner>

      <Spinner animation="border" role="status" variant="secondary">
        <span className="visually-hidden">Loading...</span>
      </Spinner>

      <Spinner animation="border" role="status" variant="success">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
}

export default Spinners;