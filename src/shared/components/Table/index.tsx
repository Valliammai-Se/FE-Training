import React from "react";
import { Table as AntTable, PaginationProps, TableProps } from "antd";
import { useSearchParams } from "react-router-dom";
import { parseNumber } from "../../utils/parser";
import type { SortOrder } from "antd/es/table/interface";
import styles from "./table.module.scss";

interface CustomTableProps<T> extends Omit<TableProps<T>, "columns" | "dataSource"> {
  headers: string[];
  data: T[];
}

const Table = <T extends object>({
  headers,
  data,
  pagination,
  ...props
}: CustomTableProps<T>) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const current = parseNumber(searchParams.get("page") || 1);
  const pageSize = parseNumber(searchParams.get("pageSize") || 10);

  const handlePageChange: PaginationProps["onChange"] = (page, size) =>
    setSearchParams({
      page: page.toString(),
      pageSize: size.toString(),
    });

  // Build columns dynamically from headers
  const columns = headers.map((header) => ({
    title: header,
    dataIndex: header,
    key: header,
    sorter: (a: any, b: any) => {
      const valA = a[header];
      const valB = b[header];
      if (!isNaN(Number(valA)) && !isNaN(Number(valB))) {
        return Number(valA) - Number(valB);
      }
      return String(valA || "").localeCompare(String(valB || ""));
    },
    sortDirections: ["ascend", "descend"] as SortOrder[],


  }));

  return (
    <div className={styles.table}>
      <AntTable
        columns={columns}
        dataSource={data}
        showSorterTooltip={false}
        rowKey={(record, index) => String(index)}
        pagination={
          pagination !== false && {
            current,
            onChange: handlePageChange,
            pageSize,
            showSizeChanger: false,
            ...pagination,
          }
        }
        {...props}
      />
    </div>
  );
};

export default Table;
