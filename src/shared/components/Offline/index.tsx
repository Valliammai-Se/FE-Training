import React from "react";

import styles from "./offline.module.scss";

interface OfflineProps {
  isOffline: boolean;
}

const Offline = ({ isOffline }: OfflineProps) => {
  return isOffline ? (
    <div className={styles.offline}>
      <span className={styles.offline__text}>No Internet Connection</span>
    </div>
  ) : (
    <></>
  );
};

export default Offline;
