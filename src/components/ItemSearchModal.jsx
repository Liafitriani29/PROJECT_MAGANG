// src/components/ItemSearchModal.jsx

import React, { useState, useMemo } from "react";
import "./ItemSearchModal.css"; // Impor CSS untuk modal

const ItemSearchModal = ({ show, onClose, itemList, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter item berdasarkan pencarian
  const filteredItems = useMemo(() => {
    return (itemList || []).filter(item => // Pengaman (itemList || [])
      (item.uraian || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.id || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [itemList, searchTerm]);

  // Jangan render apapun jika 'show' adalah false
  if (!show) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <span className="close-icon" onClick={onClose}>&times;</span>
        <h2>Cari dan Pilih Item</h2>
        
        <input
          type="text"
          className="search-input"
          placeholder="Cari berdasarkan ID atau Uraian Item..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className="item-list-container">
          <table className="item-search-table">
            <thead>
              <tr>
                <th>Item ID</th>
                <th>Uraian</th>
                <th>Satuan</th>
                <th>HPP</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length > 0 ? (
                filteredItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.uraian}</td>
                    <td>{item.satuan}</td>
                    <td>{item.hpp.toLocaleString()}</td>
                    <td>
                      <button 
                        className="btn-select"
                        onClick={() => onSelect(item)}
                      >
                        Pilih
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">Tidak ada item ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <button type="button" className="btn-cancel" onClick={onClose}>
          Batal
        </button>
      </div>
    </div>
  );
};

export default ItemSearchModal;