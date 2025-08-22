import React from "react";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import styles from "./searchComponent.module.scss";

interface Props {
  title?: string;
  onSearch?: (val: string) => void;
}

const SearchField: React.FC<Props> = ({ onSearch }) => {
  return (
    <div className={styles.header}>
      <div className={styles.searchWrap}>
        <Input
          placeholder="Search"
          allowClear
          prefix={<SearchOutlined />}
          onChange={(e) => onSearch?.(e.target.value)}
          className={styles.searchInput}
          bordered={false}
        />
      </div>
    </div>
  );
};

export default SearchField;