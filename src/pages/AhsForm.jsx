import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";
import { generateId, generateAHS } from "../utils/generateId";
import "../styles/AhsForm.css";

const AhsForm = () => {
  const [form, setForm] = useState({
    id: generateId(),
    ahs: generateAHS(),
    deskripsi: "",
    wilayah: "",
    tahun: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`AHS baru ditambahkan:\n${JSON.stringify(form, null, 2)}`);
    navigate("/ahs");
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Topbar title="Tambah AHS Baru" />
        <form onSubmit={handleSubmit} className="form-container">
          <label>ID (otomatis)</label>
          <input value={form.id} readOnly />

          <label>AHS (otomatis)</label>
          <input value={form.ahs} readOnly />

          <label>Deskripsi</label>
          <input
            name="deskripsi"
            value={form.deskripsi}
            onChange={handleChange}
            required
          />

          <label>Wilayah</label>
          <input
            name="wilayah"
            value={form.wilayah}
            onChange={handleChange}
            required
          />

          <label>Tahun</label>
          <input
            name="tahun"
            type="number"
            value={form.tahun}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-save">
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
};

export default AhsForm;
