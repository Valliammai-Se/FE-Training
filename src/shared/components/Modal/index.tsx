import React from "react";
import { Modal as AntdModal } from "antd";
import styles from "./Modal.module.scss";

export interface ModalProps {
  children?: React.ReactNode;
  closeModal: () => void;
  handleOk?: () => void | Promise<void>;
  open: boolean; 
  width?: number;
  title?: string;
  footer?: React.ReactNode; 
  confirmLoading?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  children,
  closeModal,
  handleOk,
  open,
  title,
  width,
  footer,
  confirmLoading = false,
}) => {
  return (
    <div className={styles["modal-container"]}>
      <AntdModal
        open={open} 
        title={title ?? ""}
        width={width}
        footer={footer}
        onOk={handleOk ?? closeModal}
        onCancel={closeModal}
        confirmLoading={confirmLoading}
        destroyOnClose
        centered
      >
        {children}
      </AntdModal>
    </div>
  );
};

export default Modal;
