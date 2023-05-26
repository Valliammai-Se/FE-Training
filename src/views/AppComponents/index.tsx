import { Button, Col, Row, Space } from "antd";
import { Form, Formik } from "formik";
import React, { FC } from "react";
import InputField from "../../shared/components/InputField";
import "./appComponents.scss";
import DatePicker from "../../shared/components/DatePickerField";

const options = [
  { label: "Apple", value: "Apple" },
  { label: "Pear", value: "Pear" },
  { label: "Orange", value: "Orange" },
];

interface AppComponentsProps {}

const AppComponents: FC<AppComponentsProps> = (props) => {
  const {} = props;
  return (
    <div className="app-components">
      <h1 className="text-center text-decoration">App Components</h1>
      <Formik initialValues={{ startDate: "" }} onSubmit={() => {}}>
        <Form>
          <Space direction="vertical">
            <InputField
              type="text"
              name="input"
              placeholder="Enter some text"
            />
            <DatePicker.Formik name="startDate" />
            <div className="mt-5">
              <Button type="primary" className="mr-4">
                Primary Button
              </Button>
              <Button>Default Button</Button>
            </div>
          </Space>
        </Form>
      </Formik>
    </div>
  );
};

export default AppComponents;
