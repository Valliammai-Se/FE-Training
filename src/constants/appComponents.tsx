import React from "react";

export const OPTIONS = [
  { label: "Apple", value: "Apple" },
  { label: "Pear", value: "Pear" },
  { label: "Orange", value: "Orange" }
];

export const BREADCRUMB_PARAMS = [
  {
    path: "",
    breadcrumbName: "Home"
  },
  {
    path: "",
    breadcrumbName: "Components"
  },
  {
    path: "",
    breadcrumbName: "Breadcrumb"
  }
];

export const FILE_UPLOAD = {
  name: "file",
  mockUrl: "https://www.mocky.io/v2/5cc8019d300000980a055e76",
  authorization: "authorization-text"
};

export const getFileSuccessMessage = (name?: string) =>
  `${name} file uploaded successfully`;

export const getFileErrorMessage = (name?: string) =>
  `${name} file upload failed.`;

export const LIST = [
  {
    id: "1",
    title: "Panel 1",
    description: "This is the first accordion panel",
    showArrow: true
  },
  {
    id: "2",
    title: "Panel 2",
    description: "This is the second accordion panel (without arrow)",
    showArrow: false
  },
  {
    id: "3",
    title: "Panel 3",
    description: "This is the third accordion panel",
    showArrow: true
  }
];

export const TABS = [
  {
    key: "tab_1",
    label: "Tab 1",
    children: "This is Tab 1"
  },
  {
    key: "tab_2",
    label: "Tab 2",
    children: "This is Tab 2"
  },
  {
    key: "tab_3",
    label: "Tab 3",
    children: "This is Tab 3"
  }
];
export const TIMELINE_ITEMS = [
  {
    label: "Step 3",
    children: "Demonstrating components"
  },
  {
    label: "Step 2",
    children: "Approving components"
  },
  {
    label: "Step 1",
    children: "Creating components"
  }
];

export const STEPPER_ITEMS = [
  {
    title: "Waiting",
    component: <>Waiting Step Component</>
  },
  {
    title: "In Progress",
    component: <>In Progress Step Component</>
  },
  {
    title: "Finished",
    component: <>Finished Step Component</>
  }
];

export const TABLE = {
  COLUMS: [
    {
      title: "Name",
      dataIndex: "name",
      key: "name"
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age"
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address"
    }
  ],
  DATA: [
    {
      key: "1",
      name: "Mike",
      age: 32,
      address: "10 Downing Street"
    },
    {
      key: "2",
      name: "John",
      age: 42,
      address: "1 Up Town"
    }
  ]
};
