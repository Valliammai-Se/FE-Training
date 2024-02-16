import React from "react";
import { Select } from "antd";
import styles from "./dropdownField.module.scss";
import { Field, ErrorMessage } from "formik";
import Error from "../Error";
import { SharedComponentsConstants } from "../../../constants/sharedComponents";
import { BaseOptionType } from "antd/lib/select";
import { valueType } from "antd/lib/statistic/utils";

interface DropdownFieldProps {
  name: string;
  options?: BaseOptionType[];
  title?: string;
  placeholder?: string;
  value?: valueType;
  mode?: "multiple" | "tags";
  onChange?: (value: valueType, option: BaseOptionType) => void;
}

function DropdownField(props: DropdownFieldProps) {
  const { name, title, options, placeholder, onChange, value, mode } = props;

  return (
    <Field name={name}>
      {() => {
        return (
          <div className={styles[`dropdown-field`]}>
            {title && (
              <div className={styles["dropdown-field__title"]}>{title}</div>
            )}
            <Select
              options={options}
              placeholder={
                placeholder ?? SharedComponentsConstants.SELECT_PLACEHOLDER
              }
              onChange={onChange}
              allowClear
              value={value}
              mode={mode}
            />
            <ErrorMessage name={name}>
              {(message: string) => <Error message={message} />}
            </ErrorMessage>
          </div>
        );
      }}
    </Field>
  );
}

export default DropdownField;
