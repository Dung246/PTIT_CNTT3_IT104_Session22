import React, { useState } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

function WarningToast() {
  const [show, setShow] = useState(true);

  return (
    <ToastContainer position="top-end" className="p-3">
      <Toast onClose={() => setShow(false)} show={show} bg="light" delay={3000} autohide>
        <Toast.Header closeButton>
          <strong className="me-auto">Cảnh báo</strong>
        </Toast.Header>
        <Toast.Body>Lỗi kết nối máy chủ.</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}

export default WarningToast;