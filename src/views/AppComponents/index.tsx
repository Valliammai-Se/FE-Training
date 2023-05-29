import { Button, Col, Row, Space } from "antd";
import { Form, Formik } from "formik";
import React, { FC } from "react";
import InputField from "../../shared/components/InputField";
import "./appComponents.scss";
import DatePicker from "../../shared/components/DatePickerField";
import Dropdown from "../../shared/components/DropdownField";
import { Gender } from "../../enums/genders.enum";
import OTPField from "../../shared/components/OTPField";
import RadioButton from "../../shared/components/RadioComponent";

interface AppComponentsProps {}

const AppComponents: FC<AppComponentsProps> = (props) => {
  const {} = props;
  return (
    <div className="app-components">
      <h1 className="text-center text-decoration">App Components</h1>
      <Formik
        initialValues={{ startDate: "", gender: "", otp: "", framework: "" }}
        onSubmit={() => {}}
      >
        <Form>
          <Space direction="vertical">
            <InputField
              type="text"
              name="input"
              placeholder="Enter some text"
            />
            <DatePicker.Formik name="startDate" />
            <Dropdown.Formik
              name="gender"
              placeholder="Choose Gender"
              options={[
                { label: "Male", value: Gender.MALE },
                { label: "Female", value: Gender.FEMALE },
              ]}
            />
            <RadioButton.Formik
              name="framework"
              options={[
                { label: "React", value: "react" },
                { label: "Angular", value: "angular" },
              ]}
              label="Category"
            />
            <OTPField.Formik name="otp" />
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
