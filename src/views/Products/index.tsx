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
import { act } from "react-dom/test-utils";

const { getProducts, getCompanyLogo } = ProductService();

const ProductWrapper = () => {
  const [loading, setLoading] = useState(false);
  const [companyLogo, setCompanyLogo] = useState<{ url?: string }>({});
  const [searchValue, setSearchValue] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [products, setProducts] = useState<any>();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const logoData = await getCompanyLogo(setLoading);
        const productData = await getProducts(setLoading, currentPage ?? 1);
        setProducts(productData);
        setCompanyLogo(logoData);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage, activeTab]); 

  const handleSearch = (value: string) => {
    setSearchValue(value);
  };
   const renderPagination = () => {
   if (!products?.meta) return null;
   console.log(products.meta);
  const pageSize = products?.meta?.page_size ?? 10;
  const totalItems = products?.meta?.total_items ?? 0;
  const totalPages = Math.ceil(products.meta.total_items / products.meta.page_size);
  const handleChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="custom-pagination">
      <Pagination
        current={currentPage}
        pageSize={pageSize}
        total={totalItems}
        showSizeChanger={false}
        showQuickJumper={false}
        itemRender={(page, type, originalElement) => {
          if (type === "prev") {
            return (
              <span
                onClick={() =>
                  currentPage > 1 && handleChange(currentPage - 1)
                }
                style={{ cursor: currentPage > 1 ? "pointer" : "not-allowed" }}
              >
                ‹
              </span>
            );
          }
          if (type === "next") {
            return (
              <span
                onClick={() =>
                  currentPage < totalPages && handleChange(currentPage + 1)
                }
                style={{
                  cursor: currentPage < totalPages ? "pointer" : "not-allowed",
                }}
              >
                ›
              </span>
            );
          }
          if (type === "jump-prev") return <span>«</span>;
          if (type === "jump-next") return <span>»</span>;
          return (
            <span
              onClick={() => handleChange(page)}
              style={{
                cursor: "pointer",
                fontWeight: page === currentPage ? "bold" : "normal",
              }}
            >
              {page}
            </span>
          );
        }}
      />
      <span className="page-info">{`${currentPage}/${totalPages}`}</span>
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
          onChange={(val) => {setActiveTab(val); setCurrentPage(1)}}          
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
            renderPagination()}
          {activeTab === "review" &&
            renderPagination()}
        </div>
      </div>
       <div className="tab-content">
        {activeTab === "all" && <ProductListWrapper products={products}/>}
        {activeTab === "review" && <ProductCardWrapper page = {1}/>}
      </div>
    </div>
  );
};

export default ProductWrapper;
