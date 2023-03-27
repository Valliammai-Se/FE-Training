import React from 'react'
import * as Components from 'antd'
import { Modal as CustomModal, Button } from 'antd';

interface Props {
  children?: React.ReactNode
  handleShow?: <T>(state: React.MouseEvent<T>) => void
  closeModal: <T>(state: React.MouseEvent<T>) => void
  handleOk?: <T>(state: React.MouseEvent<T>) => void
  state: boolean
  width?:number
  modalTitle?:string
  footer?:JSX.Element[]
  confirmLoading?:boolean
}

/* Pass in the following props: 
child component, 
closeModal function,
open/close state for the modal
modal Title (optional)
width (optional)
footer (optional) - pass array of JSX.Element like buttons for the footer
handleOk (optional) - pass an async function: to be used for executing async operationsw
*/
const Modal: React.FC<Props> = ({ children, closeModal, state, modalTitle, width, handleOk, footer }: Props) => {
  return (
    <>
      <CustomModal width={width ?? width} footer={footer??footer} title={modalTitle ? modalTitle : ''} visible={state} onOk={handleOk ? handleOk :closeModal} onCancel={closeModal}>
        {children}
      </CustomModal>
    </>
  )
}

export default Modal