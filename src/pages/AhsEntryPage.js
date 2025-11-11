// src/pages/AhsEntryPage.js
import React, { useState, useMemo } from 'react'; // <-- 1. TAMBAHKAN useMemo
import { itemsData } from '../data/items.js';
import AddedItemsTable from '../components/AddedItemsTable.js';
import './AhsEntryPage.css';

function AhsEntryPage() {
  // (State... tidak ada perubahan di sini)
  const [formData, setFormData] = useState({
    deskripsi: '',
    provinsi: '',
    kab: '',
    tahun: '',
  });
  const [selectedItemId, setSelectedItemId] = useState(itemsData[0].id);
  const [addedItems, setAddedItems] = useState([]);

  // --- 2. TAMBAHKAN KODE INI ---
  // Secara otomatis menghitung total HPP setiap kali 'addedItems' berubah
  const totalHpp = useMemo(() => {
    // Gunakan .reduce() untuk menjumlahkan semua 'hpp' di dalam array 'addedItems'
    return addedItems.reduce((total, currentItem) => {
      return total + currentItem.hpp;
    }, 0); // 0 adalah nilai awal total
  }, [addedItems]); // Ini adalah 'dependency array'. React HANYA akan hitung ulang jika [addedItems] berubah
  // --- BATAS KODE TAMBAHAN ---


  // (Fungsi handleFormChange, handleItemSelect, handleAddItem, handleSubmit... 
  // ...tidak ada perubahan di sini)
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleItemSelect = (e) => {
    setSelectedItemId(e.target.value);
  };
  const handleAddItem = () => {
    const itemToAdd = itemsData.find(item => item.id === selectedItemId);
    setAddedItems(prevItems => [...prevItems, itemToAdd]);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const finalData = {
      ...formData,
      items: addedItems,
      totalHpp: totalHpp // <-- Kita juga bisa tambahkan totalnya ke data kiriman
    };
    
    console.log("Data Siap Dikirim:", finalData);
    alert("Data AHS baru berhasil dibuat! Cek console log (F12) untuk melihat datanya.");
  };

  return (
    <div className="ahs-form-container">
      <form onSubmit={handleSubmit}>
        {/* (Bagian form utama... tidak ada perubahan) */}
        <h1>AHS</h1>
        <div className="form-group">
          <label htmlFor="deskripsi">DESKRIPSI</label>
          <input type="text" id="deskripsi" name="deskripsi" value={formData.deskripsi} onChange={handleFormChange} />
        </div>
        <div className="form-group">
          <label htmlFor="provinsi">PROVINSI</label>
          <input type="text" id="provinsi" name="provinsi" value={formData.provinsi} onChange={handleFormChange} />
        </div>
        <div className="form-group">
          <label htmlFor="kab">KAB</label>
          <input type="text" id="kab" name="kab" value={formData.kab} onChange={handleFormChange} />
        </div>
        <div className="form-group">
          <label htmlFor="tahun">TAHUN</label>
          <input type="text" id="tahun" name="tahun" value={formData.tahun} onChange={handleFormChange} />
        </div>
        <hr className="divider" />
        
        {/* (Bagian tambah item... tidak ada perubahan) */}
        <div className="add-item-section">
          <h2>Tambah Item Pekerjaan</h2>
          <div className="add-item-controls">
            <select value={selectedItemId} onChange={handleItemSelect}>
              {itemsData.map(item => (
                <option key={item.id} value={item.id}>
                  {item.uraian} (Grup: {item.grup})
                </option>
              ))}
            </select>
            <button type="button" onClick={handleAddItem} className="btn-add-item">
              + Tambah ke Daftar
            </button>
          </div>
        </div>

        {/* (Tabel item... tidak ada perubahan) */}
        <AddedItemsTable items={addedItems} />

        {/* --- 3. TAMBAHKAN KODE INI --- */}
        {/* Tampilkan Total HPP hanya jika ada item yang ditambahkan */}
        {addedItems.length > 0 && (
          <div className="total-hpp-container">
            <h3>Total HPP</h3>
            <div className="total-hpp-value">
              {/* Format angka agar terlihat seperti '19.242' */}
              Rp {totalHpp.toLocaleString('id-ID')}
            </div>
          </div>
        )}
        {/* --- BATAS KODE TAMBAHAN --- */}

        {/* Tombol Submit Utama */}
        <button type="submit" className="btn-submit">
          SIMPAN DATA AHS
        </button>
      </form>
    </div>
  );
}

export default AhsEntryPage;