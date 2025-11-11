import React, { useState } from "react";
import "../styles/TambahHalamanBaru.css";
import FormInput from "../components/FormInput";
import SearchItem from "../components/SearchItem";

const TambahHalamanBaru = () => {
  const [formData, setFormData] = useState({
    id: "AHS001", // otomatis
    ahs: "Analisa Harga Satuan", // otomatis
    deskripsi: "",
    wilayah: "",
    tahun: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log("Data disimpan:", formData);
    alert("Data berhasil disimpan!");
  };

  return (
    <div className="tambah-container">
      <h2>Tambah Halaman Baru</h2>

      <div className="form-container">
        <FormInput label="ID" value={formData.id} readOnly />
        <FormInput label="AHS" value={formData.ahs} readOnly />
        <FormInput
          label="Deskripsi"
          name="deskripsi"
          value={formData.deskripsi}
          onChange={handleChange}
          placeholder="Masukkan deskripsi..."
        />
        <FormInput
          label="Wilayah"
          name="wilayah"
          value={formData.wilayah}
          onChange={handleChange}
          placeholder="Masukkan wilayah..."
        />
        <FormInput
          label="Tahun"
          type="number"
          name="tahun"
          value={formData.tahun}
          onChange={handleChange}
          placeholder="Masukkan tahun..."
        />
      </div>

      {/* Komponen Pencarian Item */}
      <SearchItem />

      <div className="button-group">
        <button className="btn-tambah">+ Tambah</button>
        <button className="btn-simpan" onClick={handleSave}>
          Simpan
        </button>
      </div>
    </div>
  );
};

export default TambahHalamanBaru;
