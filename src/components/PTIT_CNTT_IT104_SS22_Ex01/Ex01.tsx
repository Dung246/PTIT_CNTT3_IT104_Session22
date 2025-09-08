import Button from 'react-bootstrap/Button';

function Ex01() {
  return (
    <div>
      <Button variant="primary">Lưu</Button>{' '}
      <Button variant="secondary">Huỷ</Button>{' '}
      <Button variant="success">Thành công</Button>{' '}
      <Button variant="warning">Cảnh báo</Button>{' '}
      <Button variant="danger">Báo lỗi</Button>{' '}
      <Button variant="info">Thôg tin</Button>{' '}
      <Button variant="link">Đường dẫn</Button>
    </div>
  );
}

export default Ex01;