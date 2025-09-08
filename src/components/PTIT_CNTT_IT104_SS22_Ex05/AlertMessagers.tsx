import React, { useState } from 'react';
import { Alert, CloseButton } from 'react-bootstrap';

function AlertMessages() {
  const [showSuccess, setShowSuccess] = useState<boolean>(true);
  const [showError, setShowError] = useState<boolean>(true);
  const [showWarning, setShowWarning] = useState<boolean>(true);

  return (
    <div className="d-flex flex-column gap-3 mt-4">
      {showSuccess && (
        <Alert variant="success" className="d-flex justify-content-between align-items-center">
          <span>Thêm tài khoản thành công.</span>
          <CloseButton onClick={() => setShowSuccess(false)} />
        </Alert>
      )}

      {showError && (
        <Alert variant="danger" className="d-flex justify-content-between align-items-center">
          <span>Thêm mới tài khoản thất bại.</span>
          <CloseButton onClick={() => setShowError(false)} />
        </Alert>
      )}

      {showWarning && (
        <Alert variant="warning" className="d-flex justify-content-between align-items-center">
          <span>Tên không được để trống.</span>
          <CloseButton onClick={() => setShowWarning(false)} />
        </Alert>
      )}
    </div>
  );
}

export default AlertMessages;