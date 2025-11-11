import React from "react";
import "../styles/TambahHalamanBaru.css";

const FormInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  readOnly = false,
}) => {
  return (
    <div className="form-input">
      <label>{label}:</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
      />
    </div>
  );
};

export default FormInput;
