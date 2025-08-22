import React, { useState, useEffect } from "react";
import Navbar from "../../shared/components/Navbar";
import Table from "../../shared/components/Table";
import "./productWrapper.scss";
import Tabs from "../../shared/components/Tabs";
import { CheckOutlined, EditOutlined, CloseOutlined, TagsOutlined, AppstoreOutlined, PlusOutlined } from '@ant-design/icons';
import SearchField from "../../shared/components/SearchField";
import { Button, Pagination } from "antd";
import ProductService from "../../services/ProductService/product.service";
import ProductListWrapper from "./ProductsListing";
import ProductCardWrapper from "./ProductsCardsListing";
import CreateProduct from "./createProduct";

const { getProducts, getCompanyLogo } = ProductService();

const ProductWrapper = () => {
  const [loading, setLoading] = useState(false);
  const [companyLogo, setCompanyLogo] = useState<{ url?: string }>({});
  const [searchValue, setSearchValue] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [currentPage1, setCurrentPage1] = useState(1);
  const [pageSize1, setPageSize1] = useState(10);
  const [totalItems1, setTotalItems1] = useState(50);
  const [totalItems2, setTotalItems2] = useState(50);
  const [currentPage2, setCurrentPage2] = useState(1);
  const [pageSize2, setPageSize2] = useState(10);
  const [isCreateOpen, setIsCreateOpen] = useState(false);


  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const logoData = await getCompanyLogo(setLoading);
        setCompanyLogo(logoData);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // <-- empty dependency → runs once

  const handleSearch = (value: string) => {
    setSearchValue(value);
  };
   const renderPagination = (
  current: number,
  pageSize: number,
  total: number,
  onChange: (page: number, size: number) => void
) => {
  console.log(pageSize, total)
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="custom-pagination">
      <Pagination
        current={current}
        pageSize={pageSize}
        total={total}
        onChange={onChange}
        showSizeChanger={false}
        showQuickJumper={false}
        itemRender={(page, type, originalElement) => {
          if (type === "prev") return <span>‹</span>;      // single arrow
          if (type === "next") return <span>›</span>;      // single arrow
          if (type === "jump-prev") return <span>«</span>; // double arrow
          if (type === "jump-next") return <span>»</span>; // double arrow
          return originalElement;
        }}
      />
      <span className="page-info">{`${current}/${totalPages}`}</span>
    </div>
  );
};

  return (
    <div className="product-wrapper">
      <Navbar logo={companyLogo.url} />

      <div className="header-section">
        <h2 className="page-title">Products</h2>

        <div className="search-field">
          <SearchField onSearch={handleSearch} />
        </div>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          className="create-product-btn"
          onClick={() => setIsCreateOpen(true)}
        >
        Create Product
        </Button>
         <CreateProduct
        open={isCreateOpen}
        closeModal={() => setIsCreateOpen(false)}
      />
      </div>

      <div className="tabs__component">
        <Tabs
          defaultActiveKey="all"
          onChange={(val) => setActiveTab(val)}          
          items={[
            { key: 'all', label: 'All Products', icon: <AppstoreOutlined /> },
            { key: 'review', label: 'In review', icon: <CheckOutlined /> },
            { key: 'approved', label: 'Approved', icon: <CheckOutlined /> },
            { key: 'draft', label: 'Draft', icon: <EditOutlined /> },
            { key: 'declined', label: 'Declined', icon: <CloseOutlined /> },
            { key: 'brands', label: 'Brands', icon: <TagsOutlined /> }
          ]}
        />
         <div className="tabs-pagination">
          {activeTab === "all" &&
            renderPagination(currentPage1, pageSize1, totalItems1, (page, size) => {
              setCurrentPage1(page);
              setPageSize1(size);
            })}
          {activeTab === "review" &&
            renderPagination(currentPage2, pageSize2, totalItems2, (page, size) => {
              setCurrentPage2(page);
              setPageSize2(size);
            })}
        </div>
      </div>
       <div className="tab-content">
        {activeTab === "all" && <ProductListWrapper page={currentPage1} pageSize={pageSize1} setTotalItems={setTotalItems1}/>}
        {activeTab === "review" && <ProductCardWrapper page = {1}/>}
      </div>
    </div>
  );
};

export default ProductWrapper;
