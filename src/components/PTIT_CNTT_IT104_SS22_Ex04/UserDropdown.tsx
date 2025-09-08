import React from 'react';
import { Dropdown, ButtonGroup } from 'react-bootstrap';

const UserDropdown: React.FC = () => {
  return (
    <Dropdown as={ButtonGroup}>
      <Dropdown.Toggle variant="light" id="dropdown-user">
        Nguyễn Văn Nam
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#settings">Cài đặt</Dropdown.Item>
        <Dropdown.Item href="#change-password">Đổi mật khẩu</Dropdown.Item>
        <Dropdown.Item href="#logout">Đăng xuất</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default UserDropdown;