
import React from "react";
import Navbar from "../../shared/components/Navbar";
import Table from "../../shared/components/Table";
import "./productWrapper.scss"; // Add styles here
import Tabs from "../../shared/components/Tabs";
import { CheckOutlined, EditOutlined, CloseOutlined, TagsOutlined, AppstoreOutlined } from '@ant-design/icons';


const ProductWrapper = () => {
  return (
    <div className="product-wrapper">
      <Navbar />
      <div className="tabs__component">
       <Tabs
        defaultActiveKey="all"
        onChange={(val) => console.log("Selected:", val)}
        items={[
          { key: 'all', label: 'All Products', icon: <AppstoreOutlined /> },
          { key: 'review', label: 'In review', icon: <CheckOutlined /> },
          { key: 'approved', label: 'Approved', icon: <CheckOutlined /> },
          { key: 'draft', label: 'Draft', icon: <EditOutlined /> },
          { key: 'declined', label: 'Declined', icon: <CloseOutlined /> },
          { key: 'brands', label: 'Brands', icon: <TagsOutlined /> }
        ]}
      />
      </div>
      <div className="table-container">
        <Table headers={["Column 1", "Column 2", "Column 3", "Column 3", "Column 4", "Column 5"]} data={[{"Column 3": "hello2"} ,{"Column 3": "hello2"}]}/>
      </div>
     

    </div>
  );
};

export default ProductWrapper;
