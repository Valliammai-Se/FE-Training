import { Button, Space } from 'antd';
import { Form, Formik } from 'formik';
import React, { FC, useState } from 'react';
import InputField from '../../shared/components/InputField';
import Tooltip from '../../shared/components/Tooltip';
import Timeline from '../../shared/components/Timeline';
import Tabs from '../../shared/components/Tabs';
import { INPUT_TYPE } from '../../enums/inputType';
import tabs from './tabs';
import Switch from '../../shared/components/Switch';
import './appComponents.scss';
import { tooltipPosition } from '../../enums/tooltipPosition';
import Drawer from '../../shared/components/Drawer';
import timelines from './timelines';
import FileUpload from '../../shared/components/FileUpload';
import DeleteModal from '../../shared/components/DeleteModal';
import Modal from '../../shared/components/Modal';
import Loader from '../../shared/components/Loader';
import Checkbox from '../../shared/components/Checkbox';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import { CheckboxValueType } from 'antd/lib/checkbox/Group';

const AppComponents: FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [checked, setChecked] = useState(true);
  const [checkedList, setCheckedList] = useState<string[]>([])
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleCheckboxGroup = (e: CheckboxValueType[]) => {
    setCheckedList(e as string[]);
    console.log(e);
  };

  const handleCheckbox = (e: CheckboxChangeEvent) => {
    setChecked((prevState) => !prevState);
    console.log(e.target.checked);
  }
  const options = [
    { label: 'Apple', value: 'Apple' },
    { label: 'Pear', value: 'Pear' },
    { label: 'Orange', value: 'Orange' },
  ];
  const handleChange = (valuesChecked: CheckboxValueType[]) => {
    console.log('checked = ', valuesChecked);
  };

  const modalFooter = [
    <Button key='back' onClick={handleCloseModal}>
      Return
    </Button>,
    <Button key='submit' type='primary' onClick={handleCloseModal}>
      Submit
    </Button>,
    <Button
      key='link'
      href='https://google.com'
      type='primary'
      onClick={handleCloseModal}
    >
      Search on Google
    </Button>,
  ];
  const OpenCloseDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  return (
    <div className='app-components'>
      <div>
        <Drawer
          closable={true}
          onClose={OpenCloseDrawer}
          open={isDrawerOpen}
          placement='left'
          title='Menu'
        >
          <p>This is the drawer body</p>
        </Drawer>
      </div>
      <Space>
        <Button onClick={OpenCloseDrawer}>Open Drawer</Button>
        <Tooltip title='This is a tooltip' placement={tooltipPosition.BOTTOM}>
          <Button>Hover over me</Button>
        </Tooltip>
      </Space>
      <div>
        <Timeline items={timelines} />
      </div>
      x
      <div>
        <Tabs items={tabs} />
      </div>
      <Formik initialValues={{}} onSubmit={() => {}}>
        <Form>
          <InputField
            type={INPUT_TYPE.TEXT}
            name='input'
            placeholder='Enter some text'
          />
          <Switch />
          <div className='mt-5'>
            <Button type='primary' className='mr-4'>
              Primary Button
            </Button>
            <Button>Default Button</Button>
          </div>
        </Form>
      </Formik>
      <div className='cflmd'>
        <p>File upload</p>
        <FileUpload handleChange={(value) => console.log(value)}>
          <Button>Upload File</Button>
        </FileUpload>
        <div className='internal-element'>
          <p>Drag N Drop File Upload</p>
          <FileUpload
            dragdrop
            handleChange={(values) => {
              console.log(values);
            }}
          ></FileUpload>
        </div>
        <div>
          <p> Delete Modal</p>
          <DeleteModal>
            <Button>Open Delete Modal</Button>
          </DeleteModal>
        </div>
        <div>
          <p>Modal</p>
          <Modal
            closeModal={handleCloseModal}
            visible={isModalOpen}
            title='Sample Heading'
            handleOk={handleCloseModal}
            footer={modalFooter}
          />
          <Button onClick={handleOpenModal}>Open</Button>
        </div>
        <div className='internal-element'>
          <p>Loader animation</p>
          <Loader />
        </div>
        <div>
          <Checkbox group options={options} onChange={(undefined, event) => event && handleCheckboxGroup(event)} />
        </div>
        <Checkbox checked={checked} onChange={(event) => event && handleCheckbox(event)} >
          Checkbox 1 
        </Checkbox>
      </div>
    </div>
  );
};

export default AppComponents;
