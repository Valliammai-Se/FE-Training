import React, { useRef, useState } from "react";
import Modal from "../../../shared/components/Modal";
import "./createProduct.scss";
import { Button } from "antd";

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
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCircleClick = () => {
    fileInputRef.current?.click(); // trigger hidden input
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
    console.log("Product Created!", formData);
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
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCancel = () => {
    resetState();
    closeModal();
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
        <input
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Product Name"
        />
        <select
          name="brand"
          value={formData.brand}
          onChange={handleInputChange}
        >
          <option value="">Select Brand</option>
        </select>
        <div className="weight-wrapper">
        <input
          name="netWeight"
          value={formData.netWeight}
          onChange={handleInputChange}
          placeholder="Product net weight or volume"
          className="net-weight-input"
        />
       <select
          name="unit"
          value={formData.unit}
          onChange={handleInputChange}
          className="unit-select"
        >
          <option value="">Unit</option>
          <option value="kg">Kg</option>
          <option value="ltr">Litre</option>
        </select>
        </div>
        <input
          name="grossWeight"
          value={formData.grossWeight}
          onChange={handleInputChange}
          placeholder="Product gross weight"
          className="start-new-row"
        />
        <select
          name="temperature"
          value={formData.temperature}
          onChange={handleInputChange}
        >
          <option value="">Temperature control</option>
          <option value="cold">Cold</option>
          <option value="ambient">Ambient</option>
        </select>
        <input
          name="density"
          value={formData.density}
          onChange={handleInputChange}
          placeholder="Density of the Product"
        />
      </div>
    </Modal>
  );
};

export default CreateProduct;
