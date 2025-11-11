import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DataTable from "../components/DataTable";
import ItemForm from "./ItemForm";
import "./Item.css";

const Item = () => {
  const [items, setItems] = useState([
    {
      id: "M_001",
      ahs: "Material",
      deskripsi: "Luminer Tipe Arteri LED 150 W",
      merek: "-",
      satuan: "Bh",
      hpp: "Rp 981000",
      vendor: "-",
      provinsi: "Jawa Tengah",
      kabupaten: "Semarang",
      tahun: "2024",
      fotoProduk: ["https://via.placeholder.com/100"],
      deskripsiProduk: "Lampu LED hemat energi untuk penerangan jalan arteri.",
      fileSpesifikasi: "/files/spesifikasi.xlsx",
      teksSpesifikasi: "• Daya: 150W\n• Tegangan: 220V",
    },
    {
      id: "M_002",
      ahs: "Jasa",
      deskripsi: "Pekerjaan Pemasangan Lampu Jalan",
      merek: "-",
      satuan: "Paket",
      hpp: "Rp 1500000",
      vendor: "PT Cahaya Nusantara",
      provinsi: "Jawa Barat",
      kabupaten: "Bandung",
      tahun: "2023",
      fotoProduk: ["https://via.placeholder.com/100"],
      deskripsiProduk: "Jasa pemasangan lampu penerangan jalan.",
      fileSpesifikasi: "/files/pemasangan.xlsx",
      teksSpesifikasi: "• Tim ahli\n• Garansi 1 tahun",
    },
  ]);

  // ✅ State untuk filter dan modal
  const [search, setSearch] = useState("");
  const [filterProvinsi, setFilterProvinsi] = useState("");
  const [filterKabupaten, setFilterKabupaten] = useState("");
  const [filterTahun, setFilterTahun] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newItem, setNewItem] = useState({
    id: "",
    ahs: "",
    deskripsi: "",
    merek: "",
    satuan: "",
    hpp: "",
    vendor: "",
    provinsi: "",
    kabupaten: "",
    tahun: "",
  });

  const [provinsiList] = useState(["Jawa Tengah", "Jawa Barat", "Jawa Timur"]);
  const [kabupatenList] = useState(["Semarang", "Bandung", "Surabaya"]);

  // 🔹 Simpan (Tambah / Edit)
  const handleSave = (item) => {
    if (editingItem) {
      setItems(items.map((it) => (it.id === editingItem.id ? item : it)));
      setEditingItem(null);
    } else {
      setItems([...items, item]);
    }
    setShowForm(false);
  };

  // 🔹 Simpan dari modal cepat
  const handleSaveModal = () => {
    setItems([...items, newItem]);
    setShowModal(false);
    setNewItem({
      id: "",
      ahs: "",
      deskripsi: "",
      merek: "",
      satuan: "",
      hpp: "",
      vendor: "",
      provinsi: "",
      kabupaten: "",
      tahun: "",
    });
    alert("✅ Data item baru berhasil ditambahkan (simulasi frontend)");
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // 🔹 Filter items
  const filteredItems = items.filter((item) => {
    const matchSearch =
      item.deskripsi.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());

    const matchProvinsi = filterProvinsi
      ? item.provinsi.toLowerCase() === filterProvinsi.toLowerCase()
      : true;

    const matchKabupaten = filterKabupaten
      ? item.kabupaten.toLowerCase() === filterKabupaten.toLowerCase()
      : true;

    const matchTahun = filterTahun ? item.tahun === filterTahun : true;

    return matchSearch && matchProvinsi && matchKabupaten && matchTahun;
  });

  return (
    <div className="vendor-container">
      <Sidebar />

      <div className="vendor-main">
        <Topbar
          search={search}
          setSearch={setSearch}
          filterWilayah={filterProvinsi} // agar tetap kompatibel
          setFilterWilayah={setFilterProvinsi}
          filterKabupaten={filterKabupaten}
          setFilterKabupaten={setFilterKabupaten}
          filterTahun={filterTahun}
          setFilterTahun={setFilterTahun}
          onAddNew={() => setShowForm(true)}
          templateType="item"
        />

        <div className="vendor-content">
          <DataTable
            data={filteredItems}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {/* Form versi lengkap */}
        {showForm && (
          <ItemForm
            show={showForm}
            onClose={() => {
              setShowForm(false);
              setEditingItem(null);
            }}
            onSave={handleSave}
            initialData={editingItem}
          />
        )}

        {/* Modal Tambah Data Cepat */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Tambah Data Item</h3>
              <input
                placeholder="ID"
                value={newItem.id}
                onChange={(e) =>
                  setNewItem({ ...newItem, id: e.target.value })
                }
              />
              <input
                placeholder="AHS"
                value={newItem.ahs}
                onChange={(e) =>
                  setNewItem({ ...newItem, ahs: e.target.value })
                }
              />
              <input
                placeholder="Deskripsi"
                value={newItem.deskripsi}
                onChange={(e) =>
                  setNewItem({ ...newItem, deskripsi: e.target.value })
                }
              />
              <input
                placeholder="Satuan"
                value={newItem.satuan}
                onChange={(e) =>
                  setNewItem({ ...newItem, satuan: e.target.value })
                }
              />
              <input
                placeholder="HPP"
                value={newItem.hpp}
                onChange={(e) =>
                  setNewItem({ ...newItem, hpp: e.target.value })
                }
              />
              <input
                placeholder="Vendor"
                value={newItem.vendor}
                onChange={(e) =>
                  setNewItem({ ...newItem, vendor: e.target.value })
                }
              />
              <input
                placeholder="Provinsi"
                value={newItem.provinsi}
                onChange={(e) =>
                  setNewItem({ ...newItem, provinsi: e.target.value })
                }
              />
              <input
                placeholder="Kabupaten"
                value={newItem.kabupaten}
                onChange={(e) =>
                  setNewItem({ ...newItem, kabupaten: e.target.value })
                }
              />
              <input
                placeholder="Tahun"
                value={newItem.tahun}
                onChange={(e) =>
                  setNewItem({ ...newItem, tahun: e.target.value })
                }
              />

              <div className="modal-buttons">
                <button onClick={handleSaveModal}>Simpan</button>
                <button onClick={() => setShowModal(false)}>Batal</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Item;
