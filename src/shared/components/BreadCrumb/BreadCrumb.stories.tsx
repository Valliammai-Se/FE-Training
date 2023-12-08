import { Meta, StoryObj, storiesOf } from '@storybook/react';
import BreadCrumb from '.';
import { Routes, BrowserRouter, Route } from "react-router-dom";
// import StoryRouter from 'storybook-react-router';
import React from 'react';
import { withRouter } from 'storybook-addon-react-router-v6';

export default {
  title: 'Components/BreadCrumb',
  component: Routes,
  decorators: [withRouter],
} as Meta<typeof BreadCrumb>;
type Story = StoryObj<typeof BreadCrumb>;


const breadCrumbParams = [
  {
    path: '',
    breadcrumbName: 'Home',
  },
  {
    path: '',
    breadcrumbName: 'Components',
  },
  {
    path: '',
    breadcrumbName: 'Breadcrumb',
  }
]

export const Normal: Story = {
  // args: {
  //   params: breadCrumbParams
  // },
  render: () => <BreadCrumb params={breadCrumbParams} />,
  // argTypes: {
  //   params: {
  //     control: {
  //       type: 'array',
  //       labels: {
  //         path: 'First Option',
  //         breadcrumbName: 'Second Option'
  //       }
  //     },
  //   }
  // },
};

Normal.args = {
  params: breadCrumbParams
}
