import React from 'react';
import { Card, Button } from 'react-bootstrap';

const CartItem = ({ title, description, image, price }) => {
  return (
    <Card style={{ width: '18rem' }} className="shadow-sm">
      <Card.Img variant="top" src={image} height={180} style={{ objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text style={{ fontSize: '14px' }}>
          {description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <Button variant="primary">Xem chi tiết</Button>
          <span>{price.toLocaleString()} đ</span>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CartItem;
