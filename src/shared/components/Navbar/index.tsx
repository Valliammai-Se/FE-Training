import React from "react";
import { Menu } from 'antd';
import styles from "./navbar.module.scss";
import Notification from "../Notification";
import { NotificationTypes } from "../../../enums/notificationTypes";

const Navbar = (props: any) => {

  const handleClick = () => {
    Notification({ message: "Logout", description: "user loggedout successfully", type: NotificationTypes.SUCCESS })
  };

  return (
    <Menu onClick={handleClick} mode="horizontal">
      <Menu.Item className={styles["navbar-item"]} key="alipay">
        Logouts
        </Menu.Item>
    </Menu>
  );
}

export default Navbar;