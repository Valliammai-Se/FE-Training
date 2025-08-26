import React, { useState, useEffect } from "react";
import Table from "../../../shared/components/Table";
import "./productsList.scss";
import ProductService from "../../../services/ProductService/product.service";

const { getProducts, getCompanyLogo } = ProductService();
interface ProductListWrapperProps {
  products: any
}
const ProductListWrapper : React.FC<ProductListWrapperProps>= ({products}) => {
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const handleSearch = (value: string) => {
    setSearchValue(value);
  };

  return (
    
      <div className="table-container">
        <Table
          headers={["Product Name", "In Review", "Approved", "Draft", "Declined", "Total"]}
          data={products?.products.map((product: any) => ({
    "Product Name": product.name,
    "In Review": product.in_review,
    "Approved": product.approved,
    "Draft": product.draft,
    "Declined": product.declined,
    "Total": product.total,
  }))}
        />
      </div>
    
  );
  
};

export default ProductListWrapper;
