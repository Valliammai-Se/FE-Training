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
import BreadCrumb from '../../shared/components/BreadCrumb';
import Accordion from '../../shared/components/Accordion';
import SearchField from '../../shared/components/SearchField';
import CustomAvatar from '../../shared/components/CustomAvatar';


const AppComponents: FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const OpenCloseDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const [searchValue, setSearchValue] = useState('');

  const breadCrumbParams = [
    {
      path: '',
      breadcrumbName: 'Home',
    },
    {
      path: '',
      breadcrumbName: 'Components',
    },
    {
      path: '',
      breadcrumbName: 'Breadcrumb',
    }
  ]


  const list = [{
    id: '1',
    title: 'home',
    description: 'This is the first accordion element',
    showArrow: true,
  }, {
    id: '2',
    title: 'profile',
    description: 'This is the first accordion element',
    showArrow: false,
  },
  {
    id: '3',
    title: 'about',
    description: 'This is the first accordion element',
    showArrow: true,
  }
  ]


  const activeKeyChanged = (key: string | string[]) => {
    console.log('what was changed?', key)
  }

  return (
    <Row className='app-components' align="top" gutter={[24, 24]}>
      <Col span={8}>
        <p className='app-components__title'>Drawer: </p>
        <Drawer
          closable={true}
          onClose={OpenCloseDrawer}
          open={isDrawerOpen}
          placement='left'
          title='Menu'
        >
          <p>This is the drawer</p>
        </Drawer>
        <Button onClick={OpenCloseDrawer}>Open</Button>
      </Col>
      <Col span={8}>
        <p className='app-components__title'>Tooltip: </p>
        <Space>

          <Tooltip title='This is a tooltip' placement={tooltipPosition.BOTTOM}>
            <Button>Hover</Button>
          </Tooltip>
        </Space>
      </Col>

      <Col span={8}>
        <p className='mt-5 app-components__title'>Switch: </p>
        <Switch />
      </Col>
      <Col span={8}>
        <p className='mt-5 app-components__title'>Button: </p>
        <Button type='primary' className='mr-4'>
          Primary Button
        </Button>
        <Button>Default Button</Button>
      </Col>
      <Col span={8}>
        <p className='mt-5 app-components__title'>Search: </p>
        <SearchField
          setSearchValue={setSearchValue}
          searchValue={searchValue}
          onSearch={() => { }}
        />
      </Col>
      <Col span={8}>
        <p className='mt-5 app-components__title'>Input: </p>
        <Formik initialValues={{}} onSubmit={() => { }}>
          <Form>
            <InputField
              type={INPUT_TYPE.TEXT}
              name='input'
              placeholder='Enter some text'
            />
          </Form>
        </Formik>
      </Col>
      <Col span={11}>
        <p className='mt-5 app-components__title'>Tabs: </p>
        <Tabs items={tabs} />
      </Col>
      <Col span={2} />
      <Col span={11}>
        <p className='mt-5 app-components__title'>Breadcrumb: </p>
        <BreadCrumb params={breadCrumbParams} />
      </Col>
      <Col span={11}>
        <p className='mt-5 app-components__title'>Accordion: </p>
        <Accordion defaultActiveKey="2" accordionList={list} onChange={activeKeyChanged} />
      </Col>
      <Col span={2} />

      <Col span={11}>
        <p className='mt-5 app-components__title'>Timeline: </p>
        <Timeline items={timelines} />
      </Col>
      <Col span={8}>
      <p className='mt-5 app-components__title'>Avatar: </p>

        <Row>
          <Col span={8}>
        <p>Small</p>

            <CustomAvatar name="Joe Pelz" size="small" />
          </Col>
          <Col span={8}> 
          <p>Large</p>
          <CustomAvatar name="Tanya Cruz" size="large" /></Col>
          <Col span={8}>
          <p>Unnamed</p>
            <CustomAvatar name="" size="large" /></Col>
        </Row>



      </Col>

    </Row>
  );
};

export default AppComponents;
