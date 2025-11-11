// src/components/AhsList.jsx
import React from "react";
import AhsDetail from "./AhsDetail";
// Topbar tidak digunakan, tapi biarkan saja jika perlu nanti
import Topbar from "./Topbar"; 
import "./Ahs.css";

// --- TAMBAHAN: Import Ikon ---
import { FaEye, FaPencilAlt, FaTrash } from "react-icons/fa";

const AhsList = ({ data, onSelect, selectedId, onEdit, onDelete }) => {
  
  // --- MODIFIKASI: Ganti nama 'handleRowClick' jadi 'handleViewClick' ---
  // Fungsi ini sekarang akan dipanggil oleh tombol Mata (View)
  const handleViewClick = (e, id) => {
    e.stopPropagation(); // Selalu gunakan stopPropagation di tombol aksi
    onSelect(id === selectedId ? null : id);
  };

  const handleEditClick = (e, id) => {
    e.stopPropagation();
    onEdit(id);
  };

  const handleDeleteClick = (e, id) => {
    e.stopPropagation();
    onDelete(id);
  };

  return (
    <div className="ahs-list-container">
      <div className="table-container">
        <table className="ahs-table">
          <thead>
            <tr>
              <th>AHS</th>
              <th>DESKRIPSI</th>
              <th>SATUAN</th>
              <th>PROVINSI</th>
              <th>KABUPATEN</th>
              <th>TAHUN</th>
              <th>HRG POKOK TOTAL</th>
              <th>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {data.map((ahs) => (
              <React.Fragment key={ahs.id}>
                {/* === BARIS UTAMA === */}
                <tr
                  className={`ahs-row ${ahs.id === selectedId ? "active" : ""}`}
                  // --- DIHAPUS: onClick ditiadakan dari <tr> ---
                >
                  <td>{ahs.id}</td>
                  <td>{ahs.deskripsi || "-"}</td>
                  <td>{ahs.unit || ahs.satuan || "-"}</td>
                  <td>{ahs.provinsi || "-"}</td>
                  <td>{ahs.kabupaten || "-"}</td>
                  <td>{ahs.tahun || "-"}</td>
                  <td>
                    {ahs.total && ahs.total > 0
                      ? ahs.total.toLocaleString()
                      : (ahs.items || [])
                          .reduce(
                            (sum, item) =>
                              sum +
                              (Number(item.volume) || 1) *
                                (Number(item.hpp) || 1),
                            0
                          )
                          .toLocaleString()}
                  </td>

                  {/* --- MODIFIKASI: Kolom Aksi dengan Ikon --- */}
                  <td className="ahs-actions">
                    {/* Tombol View/Detail (Kuning) */}
                    <button
                      className="btn-icon btn-view"
                      onClick={(e) => handleViewClick(e, ahs.id)}
                    >
                      <FaEye />
                    </button>
                    
                    {/* Tombol Edit (Biru) */}
                    <button
                      className="btn-icon btn-edit"
                      onClick={(e) => handleEditClick(e, ahs.id)}
                    >
                      <FaPencilAlt />
                    </button>

                    {/* Tombol Hapus (Merah) */}
                    <button
                      className="btn-icon btn-delete"
                      onClick={(e) => handleDeleteClick(e, ahs.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>

                {/* === BARIS DETAIL === */}
                {ahs.id === selectedId && (
                  <tr className="ahs-detail-row">
                    <td colSpan="8">
                      <AhsDetail selectedAhs={ahs} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AhsList;