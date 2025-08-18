// Navbar.tsx
import React, { useState } from "react";
import {
  SettingOutlined,
  BellOutlined,
  LogoutOutlined,
  ProfileOutlined,
  AppstoreOutlined,
  ShopOutlined,
  RocketOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import styles from "./navbar.module.scss";
import Notification from "../Notification";
import { SharedComponentsConstants } from "../../../constants/sharedComponents";

interface NavbarProps {
  logo?: string;
}

const Navbar: React.FC<NavbarProps> = ({
  logo = "https://media.istockphoto.com/id/877369086/photo/lion-panthera-leo-10-years-old-isolated-on-white.jpg?s=612x612&w=0&k=20&c=J__Jx_BX_FN7iehO965TJtPFYUl0A-bwFgIYaK32R3Y=",
}) => {
  const [activeKey, setActiveKey] = useState<string>("products");

  const handleClick = ({ key }: { key: string }) => {
    setActiveKey(key);
    if (key === "logout") {
      Notification(SharedComponentsConstants.LOGOUT_NOTIFICATION);
    }
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>
        <img src={logo} className={styles.logoImage} alt="Logo" />
      </div>
      <ul className={styles.navList}>
        <li
          className={`${styles.navItem} ${activeKey === "dashboard" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "dashboard" })}
        >
          <img
            src="https://cloud-staging.carbon-one.ca/static/media/dashboard_tog.0994fee95bf09e5ddc048c2e40e01225.svg"
            alt="Dashboard"
          />
          <span>Dashboard</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "companySetup" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "companySetup" })}
        >
          <SettingOutlined />
          <span>Company Setup</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "products" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "products" })}
        >
          <AppstoreOutlined />
          <span>Products</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "farm" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "farm" })}
        >
          <ShopOutlined />
          <span>Farm</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "climate" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "climate" })}
        >
          <RocketOutlined />
          <span>Climate</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "help" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "help" })}
        >
          <QuestionCircleOutlined />
          <span>Help</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "notifications" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "notifications" })}
        >
          <BellOutlined />
          <span>Notifications</span>
          <span className={styles.badge}></span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "profile" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "profile" })}
        >
          <ProfileOutlined />
          <span>Profile</span>
        </li>
        <li
          className={`${styles.navItem} ${activeKey === "logout" ? styles.active : ""}`}
          onClick={() => handleClick({ key: "logout" })}
        >
          <LogoutOutlined />
          <span>{SharedComponentsConstants.LOGOUT_TEXT}</span>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
