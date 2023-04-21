import React from 'react'
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd'

interface Props {
  children:React.ReactNode
  onOk?:()=>void
  onCancel?:()=>void
}
const DeleteModal:React.FC<Props> = ({children, onOk, onCancel}:Props) => {
  const {confirm} = Modal;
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
  
  return (
    <div  onClick={showDeleteConfirm}>
      {children}
    </div>
  )
}

export default DeleteModal