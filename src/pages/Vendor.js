import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import VendorForm from "./VendorForm";
import "./Vendor.css";

const Vendor = () => {
  const [vendors, setVendors] = useState([
    {
      id: "V_001",
      name: "FOKUS INDO LIGHTING, PT",
      contact: "-",
      phone: "-",
      email: "-",
      provinsi: "Jakarta",
      kabupaten: "Jakarta Selatan",
      tahun: "2024",
    },
    {
      id: "V_002",
      name: "PT Cahaya Nusantara",
      contact: "Andi",
      phone: "08123456789",
      email: "info@cahaya.co.id",
      provinsi: "Jawa Barat",
      kabupaten: "Bandung",
      tahun: "2023",
    },
    {
      id: "V_003",
      name: "PT Surya Abadi",
      contact: "Budi",
      phone: "08129876543",
      email: "budi@suryaabadi.com",
      provinsi: "Jawa Barat",
      kabupaten: "Bogor",
      tahun: "2025",
    },
  ]);

  // === State untuk modal form/detail ===
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  // === State untuk pencarian & filter ===
  const [search, setSearch] = useState("");
  const [filterProvinsi, setFilterProvinsi] = useState("");
  const [filterKabupaten, setFilterKabupaten] = useState("");
  const [filterTahun, setFilterTahun] = useState("");

  // === Logika filter data vendor ===
  const filteredVendors = vendors.filter((v) => {
    const name = v.name?.toLowerCase() || "";
    const id = v.id?.toLowerCase() || "";
    const provinsi = v.provinsi?.toLowerCase() || "";
    const kabupaten = v.kabupaten?.toLowerCase() || "";
    const tahun = v.tahun?.toLowerCase() || "";

    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      id.includes(search.toLowerCase());

    const matchesProvinsi = filterProvinsi
      ? provinsi.includes(filterProvinsi.toLowerCase())
      : true;

    const matchesKabupaten = filterKabupaten
      ? kabupaten.includes(filterKabupaten.toLowerCase())
      : true;

    const matchesTahun = filterTahun
      ? tahun.includes(filterTahun.toLowerCase())
      : true;

    return matchesSearch && matchesProvinsi && matchesKabupaten && matchesTahun;
  });

  // === CRUD Functions ===
  const handleAddOrEdit = (vendor) => {
    // pastikan semua field ada default value
    const safeVendor = {
      id: vendor.id || "",
      name: vendor.name || "",
      contact: vendor.contact || "",
      phone: vendor.phone || "",
      email: vendor.email || "",
      provinsi: vendor.provinsi || "",
      kabupaten: vendor.kabupaten || "",
      tahun: vendor.tahun || "",
    };

    if (selectedVendor) {
      setVendors(vendors.map((v) => (v.id === selectedVendor.id ? safeVendor : v)));
      setSelectedVendor(null);
    } else {
      setVendors([...vendors, safeVendor]);
    }
    setShowForm(false);
  };

  const handleEdit = (vendor) => {
    setSelectedVendor(vendor);
    setShowForm(true);
  };

  const handleView = (vendor) => {
    setSelectedVendor(vendor);
    setShowDetail(true);
  };

  const handleDelete = (id) => {
    setVendors(vendors.filter((v) => v.id !== id));
  };

  return (
    <div className="vendor-container">
      <Sidebar />

      <div className="vendor-main">
        {/* === Topbar dengan filter aktif === */}
        <Topbar
          search={search}
          setSearch={setSearch}
          filterProvinsi={filterProvinsi}
          setFilterProvinsi={setFilterProvinsi}
          filterKabupaten={filterKabupaten}
          setFilterKabupaten={setFilterKabupaten}
          filterTahun={filterTahun}
          setFilterTahun={setFilterTahun}
          onAddNew={() => setShowForm(true)}
          templateType="vendor"
        />

        {/* === Tabel Vendor === */}
        <div className="vendor-content">
          <table className="vendor-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Vendor Name</th>
                <th>Contact</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Provinsi</th>
                <th>Kabupaten</th>
                <th>Tahun</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.length > 0 ? (
                filteredVendors.map((v) => (
                  <tr key={v.id}>
                    <td>{v.id}</td>
                    <td>{v.name}</td>
                    <td>{v.contact}</td>
                    <td>{v.phone}</td>
                    <td>{v.email}</td>
                    <td>{v.provinsi}</td>
                    <td>{v.kabupaten}</td>
                    <td>{v.tahun}</td>
                    <td>
                      <div style={{ display: "flex", gap: "5px" }}>
                        <button
                          onClick={() => handleView(v)}
                          style={{
                            backgroundColor: "yellow",
                            border: "none",
                            cursor: "pointer",
                            padding: "4px 8px",
                          }}
                        >
                          👁
                        </button>
                        <button
                          onClick={() => handleEdit(v)}
                          style={{
                            backgroundColor: "blue",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                            padding: "4px 8px",
                          }}
                        >
                          ✎
                        </button>
                        <button
                          onClick={() => handleDelete(v.id)}
                          style={{
                            backgroundColor: "red",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                            padding: "4px 8px",
                          }}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", color: "gray" }}>
                    Tidak ada data ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* === Modal Form === */}
        {showForm && (
          <VendorForm
            show={showForm}
            onClose={() => {
              setShowForm(false);
              setSelectedVendor(null);
            }}
            onSubmit={handleAddOrEdit}
            initialData={selectedVendor}
          />
        )}

        {/* === Modal Detail === */}
        {showDetail && selectedVendor && (
          <div className="modal-overlay">
            <div className="modal">
              <span className="close-icon" onClick={() => setShowDetail(false)}>
                ❌
              </span>
              <h3>Detail Vendor</h3>
              <p><strong>ID:</strong> {selectedVendor.id}</p>
              <p><strong>Name:</strong> {selectedVendor.name}</p>
              <p><strong>Contact:</strong> {selectedVendor.contact}</p>
              <p><strong>Phone:</strong> {selectedVendor.phone}</p>
              <p><strong>Email:</strong> {selectedVendor.email}</p>
              <p><strong>Provinsi:</strong> {selectedVendor.provinsi}</p>
              <p><strong>Kabupaten:</strong> {selectedVendor.kabupaten}</p>
              <p><strong>Tahun:</strong> {selectedVendor.tahun}</p>
              <button className="close-btn" onClick={() => setShowDetail(false)}>
                Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vendor;
