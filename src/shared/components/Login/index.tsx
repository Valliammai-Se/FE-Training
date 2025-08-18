import React from "react";
import { Row, Col } from "antd";
import styles from "./login.module.scss";

interface Props {
  children: React.ReactNode;
}

const BackgroundImageContainer: React.FC<Props> = ({
  children,
}) => {
  return (
  <Row style={{ margin: 0, padding: 0, overflow:'hidden', height: '100vh'}} gutter={0}>
  <Col span={15} className={styles.leftPanel}>
    <div className={styles.backgroundImageContainer}>
      <div className={styles.header1}>
      <h1>Measure</h1>
      <h2>•</h2>
      <h1>Improve</h1>
      <h2>•</h2>
      <h1>Communicate</h1>
    </div>
    <div className={styles.header2}>
      <p>Trusted Carbon Intelligence for Canadian Food and Beverage Companies</p>
    </div>
    </div>
  </Col>

  <Col span={9} className={styles.rightPanel}>
    <img
      src="https://d2jauw75zsftrl.cloudfront.net/static/media/logo_full.76998fc67f109a617c6b.png"
      alt="Logo"
      className={styles.backgroundLogo}
    />
    <div className={styles.content}>{children}</div>
  </Col>
</Row>


  );
};

export default BackgroundImageContainer;
