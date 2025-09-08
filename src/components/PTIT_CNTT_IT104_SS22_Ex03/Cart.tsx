import React from 'react';
import CartItem from './CartItem';
import { Container, Row, Col } from 'react-bootstrap';

const Cart = () => {
  const items = [
    {
      title: 'MacBook Air 2018',
      description: 'The reason I am selling the machine is because it is too much power for what I need',
      image: 'https://cdn.tgdd.vn/Products/Images/44/231244/apple-macbook-air-2020-i3-mwtj2saa-(9).jpg',
      price: 30000000,
    },
    {
      title: 'MacBook Pro 2019',
      description: 'The reason I am selling the machine is because it is too much power for what I need',
      image: 'https://cdn.tgdd.vn/Products/Images/44/213031/apple-macbook-pro-2019-13-inch-touch-bar-i5-1-4ghz-8gb-128gb-muon-1-600x600.jpg',
      price: 30000000,
    }
  ];

  return (
    <Container className="my-4">
      <Row className="g-4">
        {items.map((item, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3}>
            <CartItem {...item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Cart;
