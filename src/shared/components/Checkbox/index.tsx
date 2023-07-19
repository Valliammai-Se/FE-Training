import React from 'react';
import { Checkbox as CustomCheckbox } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import { CheckboxValueType, CheckboxOptionType } from 'antd/lib/checkbox/Group';
import './Checkbox.scss';

interface CheckboxProps {
  children?: React.ReactNode;
  disabled?: boolean;
  indeterminate?: boolean;
  defaultChecked?: boolean;
  group?: boolean;
  onChange?: (handler: CheckboxChangeEvent) => void;
  onChangeMultiple?: (handler: CheckboxValueType[]) => void;
  options?: Array<CheckboxOptionType | string | number>;
  checked?: boolean;
}

/*
Features included: 
- Single Checkbox
  - Pass Label as a child
- Checkbox Group
  - Pass list of options as an array
  - onChange function - to handle checked changes
*/

const Checkbox = ({
  children,
  group,
  options,
  disabled,
  indeterminate,
  defaultChecked,
  onChange,
  onChangeMultiple,
  checked,
}: CheckboxProps) => {
  return (
    <div className='checkbox-container'>
      {group ? (
        <CustomCheckbox.Group options={options} onChange={onChangeMultiple} />
      ) : (
        <CustomCheckbox
          indeterminate={indeterminate}
          defaultChecked={defaultChecked}
          disabled={disabled}
          checked={checked}
          onChange={onChange}
        >
          {children}
        </CustomCheckbox>
      )}
    </div>
  );
};

export default Checkbox;
