import React, {useRef, useState} from "react";
import Modal from "../../../shared/components/Modal";
import "./createProduct.scss";
import { Button } from "antd";
interface CreateProductProps {
  open: boolean;
  closeModal: () => void;
}

const CreateProduct: React.FC<CreateProductProps> = ({ open, closeModal }) => {
    const [preview, setPreview] = useState<string | null>(null);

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
   const handleCreate = () => {
    console.log("Product Created!");
    closeModal();
  };
    const resetState = () => {
    setPreview(null);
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
      closeModal={closeModal}
      handleOk={() => console.log("Product created")}
      footer={[
        <Button key="create" type="primary" onClick={handleCreate}>
          Create
        </Button>,
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
      ]}// hide default footer
    >
     
      <div className="upload-circle">
  <div className="circle" onClick={handleCircleClick}>
 {preview ? (
            <img src={preview} alt="preview" className="preview-img" />
          ) : (
            <div className="camera-icon">
              <img src="/icons/camera.svg"/>
            </div>
          )} </div>
     <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept="image/*"
          onChange={handleFileChange}
        />
</div>

<div className="form-grid">
  <input placeholder="Product Name" />
  <select>
    <option>Select Brand</option>
  </select>
  <input placeholder="Product net weight or volume" />
  <select>
    <option>Unit</option>
  </select>
  <input placeholder="Product gross weight" />
  <select>
    <option>Temperature control</option>
  </select>
  <input placeholder="Density of the Product" />
</div>
    </Modal>
  );
};

export default CreateProduct;
