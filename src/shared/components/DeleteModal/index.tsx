import React from 'react'
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd'

interface Props {
  children:JSX.Element
}
const DeleteModal:React.FC<Props> = ({children}:Props) => {
  const {confirm} = Modal;
  const showDeleteConfirm = () => {
    confirm({
      title: 'Are you sure delete this task?',
      icon: <ExclamationCircleFilled />,
      content: 'Some descriptions',
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        console.log('OK');
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  };
  
  return (
    <div  onClick={showDeleteConfirm}>
      {children}
    </div>
  )
}

export default DeleteModal