import React, { useState, useMemo, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AhsList from "../components/AhsList";
import "../assets/styles/Ahs.css";
import { useNavigate } from "react-router-dom";

const AhsPage = ({ dataAhsFromApp }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [localAhsData, setLocalAhsData] = useState([]);
  const navigate = useNavigate();

  // 🔹 Ambil data dari localStorage saat halaman AHS dibuka
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("ahsData")) || [];
    setLocalAhsData(savedData);
  }, []);

  // 🔹 Gabungkan data dari props (jika ada) + localStorage + hitung total
  const dataAhsWithTotals = useMemo(() => {
    const combinedData = [
      ...(dataAhsFromApp || []),
      ...(localAhsData || []),
    ];

    return combinedData.map((ahs) => {
      if (ahs.total !== undefined) return ahs;
      const total = (ahs.items || []).reduce(
        (sum, item) => sum + (item.volume || 0) * (item.hpp || 0),
        0
      );
      return { ...ahs, total };
    });
  }, [dataAhsFromApp, localAhsData]);

  // 🔹 Filter berdasarkan pencarian
  const filteredData = dataAhsWithTotals.filter((data) =>
    (data.namaAHS || "").toLowerCase().includes(search.toLowerCase())
  );

  // --- TAMBAHAN: Fungsi untuk menangani Edit ---
  const handleEdit = (id) => {
    // Arahkan ke halaman edit dengan membawa ID
    // Anda perlu membuat halaman/route baru untuk ini, misal: /ahs/edit/:id
    console.log("Mengedit AHS dengan ID:", id);
    navigate(`/ahs/edit/${id}`);
  };

  // --- TAMBAHAN: Fungsi untuk menangani Hapus ---
  const handleDelete = (id) => {
    // Tampilkan konfirmasi sebelum menghapus
    if (window.confirm("Apakah Anda yakin ingin menghapus data AHS ini?")) {
      console.log("Menghapus AHS dengan ID:", id);

      // 1. Ambil data terbaru dari localStorage
      const savedData = JSON.parse(localStorage.getItem("ahsData")) || [];

      // 2. Buat array baru tanpa data yang ingin dihapus
      const newData = savedData.filter((item) => item.id !== id);

      // 3. Simpan kembali data baru ke localStorage
      localStorage.setItem("ahsData", JSON.stringify(newData));

      // 4. Update state lokal untuk memperbarui tampilan
      setLocalAhsData(newData);

      // 5. (Opsional) Tutup detail jika yang dihapus sedang terbuka
      if (selectedId === id) {
        setSelectedId(null);
      }
    }
  };

  return (
    <div className="ahs-page">
      <Sidebar />

      <div className="ahs-main">
        {/* 🔹 Topbar dengan pencarian dan tombol Tambah */}
        <Topbar
          search={search}
          setSearch={setSearch}
          onAddNew={() => navigate("/ahs/add")}
          templateType="AHS"
        />

        {/* 🔹 Konten utama daftar AHS */}
        <div className="ahs-content">
          <AhsList
            data={filteredData}
            onSelect={setSelectedId}
            selectedId={selectedId}
            // --- TAMBAHAN: Teruskan fungsi ke AhsList ---
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default AhsPage;