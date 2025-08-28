import React, { useRef, useState } from "react";
import Modal from "../../../shared/components/Modal";
import "./createProduct.scss";
import { CalendarOutlined } from "@ant-design/icons";
import { Button, DatePicker } from "antd";
import dayjs from "dayjs";

interface CreateProductProps {
  open: boolean;
  closeModal: () => void;
}

const CreateProduct: React.FC<CreateProductProps> = ({ open, closeModal }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    netWeight: "",
    unit: "",
    grossWeight: "",
    temperature: "",
    density: "",
    productDescription: "",
    processingFacility: "",
    processingCostPercentage: "",
    reportingYear: null,
    reportingProductionUnits: "",
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [errors, setErrors] = useState<{ [key: string]: string[] }>({});
   const [year, setYear] = useState<dayjs.Dayjs | null>(null);
  const handleCircleClick = () => {
    fileInputRef.current?.click(); // trigger hidden input
  };
   const validateForm = () => {
    const newErrors: { [key: string]: string[] } = {};

    if (!formData.name) newErrors.name = ["Please enter product name", "Required"];
    if (!preview) newErrors.preview = ["","Please select image"];
    if (!formData.brand) newErrors.brand = ["Select brand", "Required"];
    if (!formData.netWeight)
      newErrors.netWeight = ["Product net weight or volume"];
    // else if (isNaN(Number(formData.netWeight)))
    //   newErrors.netWeight = ["Product net weight should be a number"];
    if (!formData.unit) newErrors.unit = ["Unit","Required"];
    if (!formData.grossWeight)
      newErrors.grossWeight = ["Gross weight required", "Please use number only"];
    if (
      formData.netWeight &&
      formData.grossWeight &&
      Number(formData.netWeight) > Number(formData.grossWeight)
    ) {
      newErrors.netWeight[1] = "Product net weight should be less than gross weight";
    }
    if (!formData.temperature) newErrors.temperature = ["Required"];
    if (!formData.density)
      newErrors.density = ["Density required", "Please use number only"];

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = () => {
  if (!validateForm()) return;
    console.log("Product Created!", formData);
    setErrors({});
    resetState();
    closeModal();
  };

  const resetState = () => {
    setPreview(null);
    setFormData({
      name: "",
      brand: "",
      netWeight: "",
      unit: "",
      grossWeight: "",
      temperature: "",
      density: "",
      productDescription: "",
      processingFacility: "",
      processingCostPercentage: "",
      reportingYear: null,
      reportingProductionUnits: "",
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCancel = () => {
    setErrors({});
    resetState();
    closeModal();
  };
  const renderField = (
    fieldName: string,
    inputElement: React.ReactNode,
    wrapperClass?: string
  ) => {
    const fieldErrors = errors[fieldName] || [];
    return (
       <div className={wrapperClass}>
      <div>
        {fieldErrors[0] && (
          <div className="error-text error-top">{fieldErrors[0]}</div>
        )}
        {inputElement}
        {fieldErrors[1] && (
          <div className="error-text error-bottom">{fieldErrors[1]}</div>
        )}
      </div>
      </div>
    );
  };
  return (
    <Modal
      open={open}
      title="Create Product"
      closeModal={handleCancel}
      handleOk={() => console.log("Product created")}
      footer={[
        <Button key="create" type="primary" onClick={handleCreate}>
          Create
        </Button>,
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
      ]}
    >
      <div className="upload-circle">
        <div className="circle" onClick={handleCircleClick}>
          {preview ? (
            <img src={preview} alt="preview" className="preview-img" />
          ) : (
            <div className="camera-icon">
              <img src="/icons/camera.svg" />
            </div>
          )}
        </div>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept="image/*"
          onChange={handleFileChange}
        />
      </div>

     <div className="form-grid">
        {renderField(
          "name",
          <input
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Product Name"
          />
        )}
        {renderField(
          "brand",
          <select
            name="brand"
            value={formData.brand}
            onChange={handleInputChange}
          >
            <option value="">Select Brand</option>
          </select>
        )}
        <div className="weight-wrapper">
          {renderField(
            "grossWeight",
            <input
              name="grossWeight"
              value={formData.grossWeight}
              onChange={handleInputChange}
              placeholder="Product gross weight"
            />,
            "net-weight-input"
          )}

          {renderField(
            "unit",
            <select
              name="unit"
              value={formData.unit}
              onChange={handleInputChange}
            >
              <option value="">Unit</option>
              <option value="kg">Kg</option>
              <option value="ltr">Litre</option>
            </select>,
            "unit-select"
          )}
        </div>
        {renderField(
          "grossWeight",
          <input
            name="grossWeight"
            value={formData.grossWeight}
            onChange={handleInputChange}
            placeholder="Product gross weight"
          />,
          "start-new-row"
        )}
        {renderField(
          "temperature",
          <select
            name="temperature"
            value={formData.temperature}
            onChange={handleInputChange}
          >
            <option value="">Temperature control</option>
            <option value="cold">Cold</option>
            <option value="ambient">Ambient</option>
          </select>
        )}
        {renderField(
          "density",
          <input
            name="density"
            value={formData.density}
            onChange={handleInputChange}
            placeholder="Density of the Product"
          />
        )}
        {renderField(
          "productDescription",
          <textarea
            name="productDescription"
            value={formData.productDescription}
            // onChange={handleInputChange}
            placeholder="Product Description"
          />,
          "product-desc"
        )}

        <h3>Processing Facility</h3>



          {renderField(
            "processingFacility",
            <select
              name="processingFacility"
              value={formData.processingFacility}
              onChange={handleInputChange}
            >
              <option value="">Processing facility</option>
              <option value="facility1">Facility 1</option>
              <option value="facility2">Facility 2</option>
            </select>,
            "start-new-row"
          )}

          {renderField(
            "processingCostPercentage",
            <input
              name="processingCostPercentage"
              value={formData.processingCostPercentage}
              onChange={handleInputChange}
              placeholder="Percentage of processing facility cost of goods"
              className="w-full border rounded-md p-2"
            />
          )}

          {renderField(
            "reportingYear",
            <DatePicker
      picker="year"               // 👈 Only year selection
      placeholder="Choose reporting year"
      value={formData.reportingYear}
      onChange={(val) => setYear(val)}
      suffixIcon={<CalendarOutlined />}   // 👈 Custom calendar icon
      style={{ width: "100%" }}
      bordered={true}     
    />,
     "no-wrapper"   
          )}

            {renderField(
              "reportingProductionUnits",
              <input
                name="reportingProductionUnits"
                value={formData.reportingProductionUnits}
                onChange={handleInputChange}
                placeholder="Reporting period production (units)"
                className="w-full border rounded-md p-2"
              />
            )}
      </div>
    </Modal>
  );
};

export default CreateProduct;
