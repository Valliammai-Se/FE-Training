import React from "react";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Modal } from "antd";
import { DELETE_MODAL, getDeleteModalTitle } from "../../../constants";

interface DeleteModalProps {
  children: React.ReactNode;
  resource: string;
  onOk?: () => void;
  onCancel?: () => void;
  description?: string;
}
const DeleteModal: React.FC<DeleteModalProps> = ({
  children,
  onOk,
  onCancel,
  resource,
  description
}: DeleteModalProps) => {
  const { confirm } = Modal;
  const showDeleteConfirm = () => {
    confirm({
      title: getDeleteModalTitle(resource),
      icon: <ExclamationCircleFilled />,
      content: description,
      okText: DELETE_MODAL.okText,
      okType: DELETE_MODAL.okType,
      cancelText: DELETE_MODAL.cancelText,
      onOk,
      onCancel
    });
  };

  return <div onClick={showDeleteConfirm}>{children}</div>;
};

export default DeleteModal;
