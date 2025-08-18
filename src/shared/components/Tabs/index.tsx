import React, { FC, ReactNode } from 'react';
import { Segmented } from 'antd';
import styles from "./index.module.scss";

type TabItem = {
  key: string;
  label: string;
  icon?: ReactNode;
};

interface TabsProps {
  items: TabItem[];
  defaultActiveKey?: string;
  onChange?: (key: string) => void;
}

const Tabs: FC<TabsProps> = ({ items, defaultActiveKey, onChange }) => {
  return (
    <div className={styles.tabs__component}>
      <Segmented
        options={items.map(item => ({
          label: (
            <div className={styles["tab-label"]}>
              {item.icon && <span className={styles["tab-icon"]}>{item.icon}</span>}
              <span>{item.label}</span>
            </div>
          ),
          value: item.key
        }))}
        defaultValue={defaultActiveKey}
        onChange={(val) => onChange && onChange(val as string)}
        size="large"
        className="custom-tabs"
      />
    </div>
  );
};

export default Tabs;