import React, { useState, useEffect } from "react";
import "./ItemForm.css";

const ItemForm = ({ onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    ahs: "",
    deskripsi: "",
    merek: "",
    satuan: "",
    hpp: "",
    vendor: "",
    provinsi: "",
    kabupaten: "",
    tahun: "",
    deskripsiProduk: "",
    spesifikasiText: "", // ✅ teks spesifikasi
  });

  const [images, setImages] = useState([]);
  const [specFiles, setSpecFiles] = useState([]); // ✅ dokumen spesifikasi (pdf/doc)
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("");

  // ✅ Jika sedang edit
  useEffect(() => {
    if (initialData) {
      setFormData({
        ahs: initialData.ahs || "",
        deskripsi: initialData.deskripsi || "",
        merek: initialData.merek || "",
        satuan: initialData.satuan || "",
        hpp: initialData.hpp || "",
        vendor: initialData.vendor || "",
        provinsi: initialData.provinsi || "",
        kabupaten: initialData.kabupaten || "",
        tahun: initialData.tahun || "",
        deskripsiProduk: initialData.deskripsiProduk || "",
        spesifikasiText:
          initialData.spesifikasiText ||
          initialData.teksSpesifikasi ||
          initialData.spesifikasi ||
          "",
      });

      if (initialData.fotoProduk && Array.isArray(initialData.fotoProduk)) {
        const loadedImages = initialData.fotoProduk.map((url) => ({
          preview: url,
          file: null,
        }));
        setImages(loadedImages);
      }

      if (
        initialData.spesifikasiFile &&
        Array.isArray(initialData.spesifikasiFile)
      ) {
        const loadedFiles = initialData.spesifikasiFile.map((url) => ({
          name: url.split("/").pop(),
          preview: url,
          file: null,
        }));
        setSpecFiles(loadedFiles);
      }
    }
  }, [initialData]);

  // ✅ Bersihkan URL object saat komponen unmount
  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.preview && img.file) URL.revokeObjectURL(img.preview);
      });
      specFiles.forEach((f) => {
        if (f.preview && f.file) URL.revokeObjectURL(f.preview);
      });
    };
  }, [images, specFiles]);

  // ✅ handle input teks biasa
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ handle upload foto
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages([...images, ...newImages]);
  };

  // ✅ handle upload file spesifikasi (pdf/doc)
  const handleSpecFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map((file) => ({
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
    }));
    setSpecFiles([...specFiles, ...newFiles]);
  };

  // ✅ hapus file/gambar
  const handleRemoveImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const handleRemoveSpecFile = (index) => {
    const newFiles = [...specFiles];
    newFiles.splice(index, 1);
    setSpecFiles(newFiles);
  };

  // ✅ simpan data
  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      ...formData,
      fotoProduk: images.map((img) => img.preview),
      spesifikasiFile: specFiles.map((f) => f.preview),
      teksSpesifikasi: formData.spesifikasiText,
    };

    console.log("Data disimpan:", newItem);
    onSave(newItem);

    const type = initialData ? "edit" : "save";
    setPopupType(type);
    setPopupMessage(
      type === "edit" ? "Data berhasil diedit!" : "Data berhasil disimpan!"
    );

    setTimeout(() => {
      setPopupMessage("");
      onClose();
    }, 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content white">
        <h2>{initialData ? "Edit Data Item" : "Tambah Data Item"}</h2>

        <form onSubmit={handleSubmit}>
          {/* === Input utama === */}
          <div className="form-group">
            <label>AHS</label>
            <input name="ahs" value={formData.ahs} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Deskripsi</label>
            <input
              name="deskripsi"
              value={formData.deskripsi}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Merek</label>
            <input
              name="merek"
              value={formData.merek}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Satuan</label>
            <input
              name="satuan"
              value={formData.satuan}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>HPP</label>
            <input
              type="number"
              name="hpp"
              value={formData.hpp}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Vendor</label>
            <input
              name="vendor"
              value={formData.vendor}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Provinsi</label>
            <input
              name="provinsi"
              value={formData.provinsi}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Kabupaten</label>
            <input
              name="kabupaten"
              value={formData.kabupaten}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Tahun</label>
            <input
              type="number"
              name="tahun"
              value={formData.tahun}
              onChange={handleChange}
            />
          </div>

          {/* === Upload Foto Produk === */}
          <div className="form-group">
            <label>Upload Foto Produk</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />
            <div className="image-preview-grid">
              {images.map((img, index) => (
                <div key={index} className="image-thumbnail">
                  <img src={img.preview} alt={`preview-${index}`} />
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemoveImage(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* === Deskripsi Produk === */}
          <div className="form-group">
            <label>Deskripsi Produk</label>
            <textarea
              name="deskripsiProduk"
              value={formData.deskripsiProduk}
              onChange={handleChange}
            />
          </div>

          {/* === Spesifikasi === */}
          <div className="form-group">
            <label>Spesifikasi (Dokumen & Teks)</label>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx"
              onChange={handleSpecFileChange}
            />
            <ul className="file-list">
              {specFiles.map((file, index) => (
                <li key={index}>
                  <a
                    href={file.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {file.name}
                  </a>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemoveSpecFile(index)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <textarea
              name="spesifikasiText"
              placeholder="Tuliskan deskripsi spesifikasi..."
              value={formData.spesifikasiText}
              onChange={handleChange}
            />
          </div>

          {/* === Tombol Simpan/Batal === */}
          <div className="button-group">
            <button type="submit" className="btn-save">
              Simpan
            </button>
            <button type="button" className="btn-cancel" onClick={onClose}>
              Batal
            </button>
          </div>
        </form>

        {/* ✅ Popup message */}
        {popupMessage && (
          <div
            className={`popup-message ${
              popupType === "save" ? "popup-save" : "popup-edit"
            }`}
          >
            {popupMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemForm;
