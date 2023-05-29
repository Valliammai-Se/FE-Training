import React, { ComponentProps } from "react";
import { Radio, Space } from "antd";
import { Field } from "formik";

import "./radioComponent.scss";

interface RadioButtonProps {
  label?: string;
}

type Props = RadioButtonProps & ComponentProps<typeof Radio.Group>;

const RadioButton = ({ label, ...props }: Props) => (
  <Space className="radio-component">
    {label && <span className="radio-component__label">{label}</span>}
    <Radio.Group {...props} />
  </Space>
);

const RadioButtonWithFormik = ({ name, ...props }: Props) => (
  <Field name={name} as={RadioButton} {...props} />
);

RadioButton.Formik = RadioButtonWithFormik;

export default RadioButton;
