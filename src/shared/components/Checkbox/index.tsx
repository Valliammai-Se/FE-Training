import React from 'react';
import { Checkbox as CustomCheckbox } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import { CheckboxValueType } from 'antd/lib/checkbox/Group';
import './Checkbox.scss';

interface CheckboxProps {
  children?: React.ReactNode;
  disabled?: boolean;
  indeterminate?: boolean;
  defaultChecked?: boolean;
  group?: boolean;
  onChange?: (list: CheckboxValueType[]) => void;
  options?: string[];
  checked?: string[];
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
  checked,
  options,
  disabled,
  indeterminate,
  defaultChecked,
}: CheckboxProps) => {
  const plainOptions = ['Apple', 'Orange', 'Pineapple', 'Mango'];
  const defaultCheckedList = ['Apple', 'Orange'];
  const [checkedList, setCheckedList] =
    React.useState<CheckboxValueType[]>(defaultCheckedList);
  // Handling single checkbox
  const handleSingleCheckox = (e: CheckboxChangeEvent) => {
    console.log(`checked: ${e.target.checked}`);
  };

  // Example: Handling group checkbox
  const onChange = (list: CheckboxValueType[]) => {
    setCheckedList(list);
  };

  return (
    <div className='checkbox-container'>
      {group ? (
        <CustomCheckbox.Group
          options={plainOptions}
          value={checkedList}
          onChange={onChange}
        />
      ) : (
        <CustomCheckbox
          indeterminate={indeterminate}
          defaultChecked={defaultChecked}
          disabled={disabled}
          onChange={handleSingleCheckox}
        >
          {children}
        </CustomCheckbox>
      )}
    </div>
  );
};

export default Checkbox;
