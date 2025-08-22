import React, { useState, useEffect } from "react";
import Table from "../../../shared/components/Table";
import "./productsList.scss";
import ProductService from "../../../services/ProductService/product.service";

const { getProducts, getCompanyLogo } = ProductService();
interface ProductListWrapperProps {
  page?: number;
  pageSize?: number;
  setTotalItems: React.Dispatch<React.SetStateAction<number>>;
}
const ProductListWrapper : React.FC<ProductListWrapperProps>= ({page = 1, pageSize = 10, setTotalItems}) => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any>();
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const productData = await getProducts(setLoading, page ?? 1);
        setProducts(productData);
        setTotalItems(productData.meta.totalItems)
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
