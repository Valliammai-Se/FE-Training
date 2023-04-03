import { Button, Col, Row } from "antd";
import { Form, Formik } from "formik";
import React, { FC, useState } from "react";
import { tooltipPosition } from "../../enums/tooltipPosition";
import DrawerComponent from "../../shared/components/DrawerComponent";
import InputField from "../../shared/components/InputField";
import TabComponent from "../../shared/components/Tabs";
import TimeLineComponent from "../../shared/components/TimeLineComponent";
import TooltipComponent from "../../shared/components/TooltipComponent";

import "./appComponents.scss";

const options = [
  { label: "Apple", children: "Apple",key:"1" },
  { label: "Pear", children: "Pear" ,key:"2"},
  { label: "Orange", children: "Orange" ,key:"3"},
];

interface AppComponentsProps { }

const AppComponents: FC<AppComponentsProps> = (props) => {
  const { } = props;
  const [openDrawer, setOpenDrawer] = useState(false);
  return (
    <div className="app-components">
      <TabComponent items={options} onEdit={()=>{}}/>
      {/* <TimeLineComponent
        items={[
          {
            label: '2015-09-01',
            children: 'Create a services',
          },
          {
            label: '2015-09-01 09:12:11',
            children: 'Solve initial network problems',
          },
          {
            label: '2015-09-01 09',
            children: 'Technical testing',
          },
          {
            label: '2015-09-01 09:12:11',
            children: 'Network problems being solved',
          },
        ]}
      /> */}
      <h1 className="text-center text-decoration">App Components</h1>
      <TooltipComponent title="this is the hovered" placement={tooltipPosition.BOTTOM}>



        <Button type="primary" className="mr-4" onClick={() => setOpenDrawer(true)}>
          Primary Button
        </Button>
      </TooltipComponent>
      <DrawerComponent closable={true} title="get started" open={openDrawer} onClose={() => setOpenDrawer(false)} >
        <h1>hi there</h1>
      </DrawerComponent>
      <Formik initialValues={{}} onSubmit={() => { }}>
        <Form>
          <InputField type="text" name="input" placeholder="Enter some text" />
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
