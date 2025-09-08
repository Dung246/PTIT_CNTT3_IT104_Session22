import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Ex03() {
  return (
    <Card style={{ width: '36rem', padding: '16px',gap:'5px' }}>
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <div style={{ flex: 1 }}>
          <Card.Img variant="top" src="https://thf.bing.com/th/id/OIP.1fLQuHPi2n_xb5UzLjytKQHaE8?w=264&h=180&c=7&r=0&o=7&cb=thfc1&dpr=1.3&pid=1.7&rm=3" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              The reason iam selling the machine is because it too much power for what i need 
            </Card.Text className="">
            <Button variant="primary">Xem chi tiết</Button>
            <span>30.000.000 đ</span>
          </Card.Body>
        </div>
        <div style={{ flex: 1 }}>
          <Card.Img variant="top" src="https://thf.bing.com/th/id/OIP.i4PsetIPBI9iCutfGQlbRAHaHa?w=184&h=184&c=7&r=0&o=7&cb=thfc1&dpr=1.3&pid=1.7&rm=3"  />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              He reason iam selling  the machine is because it is too much power for what i need
            </Card.Text>
            <Button variant="primary">Xem chi tiết</Button>
            <span>30.000.000 đ</span>
          </Card.Body>
        </div>
      </div>
    </Card>
  );
}

export default Ex03;
