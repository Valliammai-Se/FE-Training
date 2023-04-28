import React from 'react';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd';

interface DeleteModalProps {
  children: React.ReactNode;
  onOk?: () => void;
  onCancel?: () => void;
}
const DeleteModal: React.FC<DeleteModalProps> = ({
  children,
  onOk,
  onCancel,
}: DeleteModalProps) => {
  const { confirm } = Modal;
  const showDeleteConfirm = () => {
    confirm({
      title: 'Are you sure delete this task?',
      icon: <ExclamationCircleFilled />,
      content: 'Some descriptions',
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk,
      onCancel,
    });
  };

  return <div onClick={showDeleteConfirm}>{children}</div>;
};

export default DeleteModal;
