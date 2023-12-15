import React from "react";
import styles from "./offline.module.scss";
import { OFFLINE_TEXT } from "../../../constants";

interface OfflineProps {
  isOffline: boolean;
}

const Offline = ({ isOffline }: OfflineProps) => {
  return isOffline ? (
    <div className={styles.offline}>
      <span className={styles.offline__text}>{OFFLINE_TEXT}</span>
    </div>
  ) : null;
};

export default Offline;
