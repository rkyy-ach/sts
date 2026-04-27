import React from 'react';
import { useSelector } from 'react-redux';

const InventoryList = () => {
  const items = useSelector((state) => state.inventory.items);

  return (
    <table border="1" style={{ width: '100%', marginTop: '20px', textAlign: 'left' }}>
      <thead>
        <tr>
          <th>Nama Barang</th>
          <th>Kuantitas</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.nama}</td>
            <td>{item.jumlah}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default InventoryList;