import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/inventory/inventorySlice';

const InventoryForm = () => {
  const [nama, setNama] = useState('');
  const [jumlah, setJumlah] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nama && jumlah) {
      dispatch(addItem({ 
        id: Date.now(), 
        nama, 
        jumlah: parseInt(jumlah) 
      }));
      setNama('');
      setJumlah('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Nama Barang" 
        value={nama} 
        onChange={(e) => setNama(e.target.value)} 
      />
      <input 
        type="number" 
        placeholder="Kuantitas" 
        value={jumlah} 
        onChange={(e) => setJumlah(e.target.value)} 
      />
      <button type="submit">Tambah</button>
    </form>
  );
};

export default InventoryForm;