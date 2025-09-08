import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

interface FormData {
  email: string;
  password: string;
  fullname: string;
  address: string;
  city: string;
  district: string;
  postalCode: string;
}

function RegisterForm() {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    fullname: '',
    address: '',
    city: 'Hà Nội',
    district: 'Thanh Xuân',
    postalCode: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <Form onSubmit={handleSubmit} style={{ maxWidth: 700, margin: 'auto' }}>
      <h3 className="mb-4 text-center">Đăng ký tài khoản</h3>
      <Row className="mb-3">
        <Form.Group as={Col} controlId="formEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Nhập email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group as={Col} controlId="formPassword">
          <Form.Label>Mật khẩu</Form.Label>
          <Form.Control
            type="password"
            placeholder="Nhập mật khẩu"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </Form.Group>
      </Row>

      <Form.Group className="mb-3" controlId="formFullname">
        <Form.Label>Họ và tên</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ví dụ: Nguyễn Văn A"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formAddress">
        <Form.Label>Địa chỉ</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ví dụ: Thanh Xuân, Hà Nội"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Row className="mb-3">
        <Form.Group as={Col} controlId="formCity">
          <Form.Label>Thành phố</Form.Label>
          <Form.Select name="city" value={formData.city} onChange={handleChange} required>
            <option>Hà Nội</option>
            <option>Hồ Chí Minh</option>
            <option>Đà Nẵng</option>
          </Form.Select>
        </Form.Group>

        <Form.Group as={Col} controlId="formDistrict">
          <Form.Label>Quận</Form.Label>
          <Form.Select name="district" value={formData.district} onChange={handleChange} required>
            <option>Thanh Xuân</option>
            <option>Ba Đình</option>
            <option>Hoàn Kiếm</option>
          </Form.Select>
        </Form.Group>

        <Form.Group as={Col} controlId="formPostalCode">
          <Form.Label>Mã bưu điện</Form.Label>
          <Form.Control
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
          />
        </Form.Group>
      </Row>

      <Button variant="primary" type="submit" className="w-100">
        Submit
      </Button>
    </Form>
  );
}

export default RegisterForm;