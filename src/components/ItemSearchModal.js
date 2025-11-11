import React from "react";
import "./Modal.css";

const ItemSearchModal = ({ show, items, onSelect, onClose }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Pilih Item</h3>
        <ul>
          {items.map((item) => (
            <li key={item.item_id} onClick={() => onSelect(item)}>
              {item.item_id} - {item.uraian}
            </li>
          ))}
        </ul>
        <button className="close-btn" onClick={onClose}>
          Tutup
        </button>
      </div>
    </div>
  );
};

export default ItemSearchModal;
