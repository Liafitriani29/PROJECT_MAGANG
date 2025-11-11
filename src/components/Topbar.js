import React, { useState, useRef } from "react";
import "./Topbar.css";

const Topbar = ({
  search,
  setSearch,
  filterProvinsi,
  setFilterProvinsi,
  filterKabupaten,
  setFilterKabupaten,
  filterWilayah,
  setFilterWilayah,
  filterTahun,
  setFilterTahun,
  onAddNew,
  templateType,
}) => {
  const [provinsiOptions] = useState(["Jakarta", "Jawa Barat", "Jawa Timur"]);
  const [kabupatenOptions] = useState(["Bandung", "Bogor", "Surabaya", "Madiun"]);
  const [showDropdown, setShowDropdown] = useState(false);
  const fileInputRef = useRef(null);

  const handleExportClick = () => {
    alert("✅ Data berhasil diekspor (contoh file CSV dibuat)!");
  };

  const toggleDropdown = () => setShowDropdown((prev) => !prev);

  const handleImportFile = () => {
    fileInputRef.current.click();
    setShowDropdown(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`📥 File "${file.name}" berhasil dipilih untuk diimpor (simulasi).`);
    }
  };

  // Pilih file template sesuai halaman
  const getTemplateFile = () => {
    switch (templateType) {
      case "item":
        return "/template_item.csv";
      case "vendor":
        return "/template_vendor.csv";
      case "ahs":
        return "/template_ahs.csv";
      default:
        return "/template_default.csv";
    }
  };

  const handleDownloadTemplate = () => {
    const link = document.createElement("a");
    link.href = getTemplateFile();
    link.download = getTemplateFile().split("/").pop();
    link.click();
    setShowDropdown(false);
  };

  return (
    <div className="topbar">
      {/* ===== Filter & Search ===== */}
      <div className="input-group">
        {/* Search bar */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input uniform-input search-with-icon"
            placeholder="Cari..."
            value={search || ""}
            onChange={(e) => setSearch && setSearch(e.target.value)}
          />
        </div>

        {/* Provinsi / Wilayah filter */}
        {(setFilterProvinsi || setFilterWilayah) && (
          <input
            list="provinsi-options"
            className="search-input uniform-input"
            placeholder="Provinsi / Wilayah"
            value={filterProvinsi || filterWilayah || ""}
            onChange={(e) => {
              if (setFilterProvinsi) setFilterProvinsi(e.target.value);
              if (setFilterWilayah) setFilterWilayah(e.target.value);
            }}
          />
        )}
        <datalist id="provinsi-options">
          {provinsiOptions.map((p, i) => (
            <option key={i} value={p} />
          ))}
        </datalist>

        {/* Kabupaten filter (optional) */}
        {setFilterKabupaten && (
          <>
            <input
              list="kabupaten-options"
              className="search-input uniform-input"
              placeholder="Kabupaten"
              value={filterKabupaten || ""}
              onChange={(e) => setFilterKabupaten(e.target.value)}
            />
            <datalist id="kabupaten-options">
              {kabupatenOptions.map((k, i) => (
                <option key={i} value={k} />
              ))}
            </datalist>
          </>
        )}

        {/* Tahun filter (optional) */}
        {setFilterTahun && (
          <input
            type="text"
            className="search-input uniform-input"
            placeholder="Tahun"
            value={filterTahun || ""}
            onChange={(e) => setFilterTahun(e.target.value)}
          />
        )}
      </div>

      {/* ===== Tombol Aksi ===== */}
      <div className="topbar-buttons">
        <button className="btn-blue" onClick={handleExportClick}>
          📤 Ekspor
        </button>

        <div className="dropdown">
          <button className="btn-green" onClick={toggleDropdown}>
            📥 Impor ▼
          </button>
          {showDropdown && (
            <div className="dropdown-menu">
              <button onClick={handleDownloadTemplate}>📄 Unduh Template</button>
              <button onClick={handleImportFile}>📂 Pilih File Impor</button>
            </div>
          )}
        </div>

        <button className="btn-blue" onClick={onAddNew}>
          + Baru
        </button>

        <input
          type="file"
          accept=".csv,.xlsx"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </div>
    </div>
  );
};

export default Topbar;
