import { Button } from "antd";
import { Form, Formik } from "formik";
import React, { FC } from "react";
import InputField from "../../shared/components/InputField";
import Tooltip from "../../shared/components/Tooltip";
import Timeline from "../../shared/components/Timeline";
import Tabs from "../../shared/components/Tabs";
import Switch from "../../shared/components/Switch";


import "./appComponents.scss";


interface AppComponentsProps { }

const AppComponents: FC<AppComponentsProps> = (props) => {
  const { } = props;
  return (
    <div className="app-components">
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
