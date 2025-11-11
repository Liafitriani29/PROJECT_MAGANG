// src/components/AddedItemsTable.js
import React from 'react';
import './AddedItemsTable.css';

function AddedItemsTable({ items }) {
  // Jika tidak ada item, jangan tampilkan tabel sama sekali
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="added-items-list">
      <h3>Item yang Sudah Ditambahkan:</h3>
      <table>
        <thead>
          <tr>
            <th>Uraian Pekerjaan</th>
            <th>Satuan</th>
            <th>HPP</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            // Kita pakai index sebagai key di sini karena item bisa duplikat
            <tr key={index}>
              <td>
                {item.uraian}
                {/* ID (item.id) dan AHS (item.grup) tetap tersimpan di data, 
                    tapi tidak kita tampilkan sesuai permintaan. */}
              </td>
              <td>{item.satuan}</td>
              <td>{item.hpp.toLocaleString('id-ID')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AddedItemsTable;