import { Button, Space } from "antd";
import { Form, Formik } from "formik";
import React, { FC, useState } from "react";
import InputField from "../../shared/components/InputField";
import Tooltip from "../../shared/components/Tooltip";
import Timeline from "../../shared/components/Timeline";
import Tabs from "../../shared/components/Tabs";

import Switch from "../../shared/components/Switch";
import "./appComponents.scss";
import { tooltipPosition } from "../../enums/tooltipPosition";
import Drawer from "../../shared/components/Drawer";


interface AppComponentsProps { }

const TimelineItems=[{
  label:'First',
  children: <p>Hello</p>,
},
{
  label:'Second',
  children: <p>Hello Second</p>,
},
{
  label:'Third',
  children: <p>Third</p>,
},
]

const TabsItems=[{
key:'One',
label:'One',
children:<p>This is First Item</p> 
},
{
key:'Two',
label:'Two',
children:<p>This is Second Item</p> 
},
{
key:'Third',
label:'Third',
children:<p>This is Third Item</p> 
}
]
const AppComponents: FC<AppComponentsProps> = (props) => {


const [isDrawerOpen, setIsDrawerOpen] = useState(false);

const OpenCloseDrawer=()=>setIsDrawerOpen(!isDrawerOpen);
  const { } = props;
  return (
    <div className="app-components">
      <div>
        <Drawer closable={true} onClose={OpenCloseDrawer} open={isDrawerOpen} placement="left" title="Menu">
            <p>
              This is the drawer body
            </p>
        </Drawer>
      </div>
      <Space>
      <Button onClick={OpenCloseDrawer}>Open Drawer</Button>
      <Tooltip title="This is a tooltip" placement={tooltipPosition.BOTTOM} >
            <Button>Hover over me</Button>
      </Tooltip>
      </Space>
     
     <div>
      <Timeline items={TimelineItems}/>
     </div>
     <div>
      <Tabs items={TabsItems}/>
     </div>

      <Formik initialValues={{}} onSubmit={() => { }}>
        <Form>
          <InputField type="text" name="input" placeholder="Enter some text" />
          <Switch />
          <div className="mt-5">
            <Button type="primary" className="mr-4">
              Primary Button
            </Button>
            <Button>Default Button</Button>
          
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default AppComponents;
