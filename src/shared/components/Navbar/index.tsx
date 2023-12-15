import React from "react";
import { Menu } from "antd";
import styles from "./navbar.module.scss";
import Notification from "../Notification";
import { LOGOUT_TEXT, LOGOUT_NOTIFICATION, NAVBAR } from "../../../constants";

const Navbar = () => {
  const handleClick = () => Notification(LOGOUT_NOTIFICATION);
  return (
    <Menu onClick={handleClick} mode={NAVBAR.MODE}>
      <Menu.Item className={styles["navbar-item"]}>{LOGOUT_TEXT}</Menu.Item>
    </Menu>
  );
};

export default Navbar;
