import React, { useState, useEffect } from "react";
import "./productsCardsList.scss";
import ProductService from "../../../services/ProductService/product.service";
import CardGrid, { CardField } from "../../../shared/components/Card";
const { getProducts, getCompanyLogo } = ProductService();
import { MoreOutlined } from "@ant-design/icons";
interface ProductListWrapperProps {
  page?: number;
}

const ProductCardWrapper : React.FC<ProductListWrapperProps>= ({page = 1}) => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any>();
  const [companyLogo, setCompanyLogo] = useState<{ url?: string }>({});
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const productData = await getProducts(setLoading, page ?? 1);
        setProducts(productData);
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
const fields: CardField[] = [
  { key: "dateRange", icon: "https://cdn-icons-png.flaticon.com/512/747/747310.png" }, // calendar icon
  { key: "facility", icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png" }, // factory icon
  { key: "brand", icon: "https://cdn-icons-png.flaticon.com/512/25/25694.png" }, // brand/tag icon
  {
    key: "carbonValue",
    render: (value) => `${value} kgCO₂e`,
  },
];


const data = [
  {
    image: "https://cdn-icons-png.flaticon.com/512/4151/4151585.png",
    title: "Test Product copy copy",
    dateRange: "04/2023 - 11/2023",
    facility: "Veg Salad Processing Facility Edited",
    brand: "Brand1",
    carbonValue: 9.786,
  },
   {
    image: "https://cdn-icons-png.flaticon.com/512/4151/4151585.png",
    title: "Test Product copy copy",
    dateRange: "04/2023 - 11/2023",
    facility: "Veg Salad Processing Facility Edited",
    brand: "Brand1",
    carbonValue: 9.786,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/4151/4151585.png",
    title: "Test Product copy copy",
    dateRange: "04/2023 - 11/2023",
    facility: "Veg Salad Processing Facility Edited",
    brand: "Brand1",
    carbonValue: 9.786,
  },
  {
    image: "https://cdn-icons-png.flaticon.com/512/4151/4151585.png",
    title: "Test Product copy copy",
    dateRange: "04/2023 - 11/2023",
    facility: "Veg Salad Processing Facility Edited",
    brand: "Brand1",
    carbonValue: 9.786,
  },
];


  return (
      <CardGrid fields={fields}
      data={data}
      imageKey="image"
      titleKey="title"
      actions={<MoreOutlined />} >

      </CardGrid>
  );
  
};

export default ProductCardWrapper;
