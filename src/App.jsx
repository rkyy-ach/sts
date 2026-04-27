import React from 'react';
import InventoryForm from './components/InventoryForm';
import InventoryList from './components/InventoryList';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '500px' }}>
      <h2>Einventory Masjid</h2>
      <InventoryForm />
      <InventoryList />
    </div>
  );
}

export default App;