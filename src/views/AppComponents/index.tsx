import { Button, Space, Col, Row } from 'antd';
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
import BreadcrumbComponent from "../../shared/components/BreadcrumbComponent";
import CustomAvatar from "../../shared/components/CustomAvatar";
import SearchComponent from "../../shared/components/SearchComponent";

const AppComponents: FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const OpenCloseDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const [searchValue, setSearchValue] = useState('');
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
      <BreadcrumbComponent routes={[{title: 'Home'},{title:<>App Components</>}]}/>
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
      <SearchComponent 
        setSearchValue={setSearchValue}
        searchValue={searchValue}
        onSearch={() => {}}
      />
      <CustomAvatar name="named avatar" size="small" />
      <CustomAvatar name="testing asdames" size="large" />
      {/* <CustomAvatar name="testing names" /> */}
    </div>
  );
};

export default AppComponents;
