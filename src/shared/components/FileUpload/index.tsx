import React from 'react'
import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import {InboxOutlined} from '@ant-design/icons';
import { Button, message, Upload } from 'antd';
import './FileUpload.scss';


interface FileUploadProps {
  children?: React.ReactNode 
  dragdrop?:boolean
  uploadIcon?:JSX.Element
  uploadText?:string
  uploadHint?:string
  fileTypes?:string
  actionURL?:string
  
}

// Props for generic upload with a button: child component 
// Props for DragnDrop:dragdrop, uploadIcon, uploadText, uploadHint, fileTypes
const FileUpload = ({children, actionURL, dragdrop, uploadIcon, uploadText, uploadHint, fileTypes}: FileUploadProps) => {
  const {Dragger} = Upload;
  console.log('file types: ',fileTypes);
  const propsDragDrop: UploadProps = {
    name:'file',
    action:actionURL ? actionURL :'https://www.mocky.io/v2/5cc8019d300000980a055e76', //uploading URL
    headers: {
      authorization: 'authorization-text'
    },
    accept:fileTypes,
    onChange(info) {
      if (info.file.status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === 'done') {
        message.success(`${info.file.name} file uploaded successfully`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  
  };
  const propsGeneric: UploadProps = {
    name:'file',
    action:'https://www.mocky.io/v2/5cc8019d300000980a055e76',
    headers: {
      authorization: 'authorization-text'
    },
    onChange(info) {
      if (info.file.status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === 'done') {
        message.success(`${info.file.name} file uploaded successfully`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    }
  };
  return (
    <div className='file-upload-container'>
    {dragdrop ? (
    <Dragger {...propsDragDrop}>
      <p className="ant-upload-drag-icon">{uploadIcon}</p>
      <p className="ant-upload-text">{uploadText}</p>
    <p className="ant-upload-hint">
      {uploadHint}
    </p>
    </Dragger>) : 
    (<Upload {...propsGeneric} className='file-upload'>{children}</Upload>)}
    </div>
  )
}

export default FileUpload;