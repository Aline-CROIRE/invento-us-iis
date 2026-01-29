import { useEffect, useState } from 'react';
import { API } from '../services/api'; // Assume API export added to previous step

const Inventory = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchInventory = async () => {
      const res = await API.get('/inventory');
      setItems(res.data);
    };
    fetchInventory();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-invento-navy">Shop Inventory</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Product</th>
            <th>SKU</th>
            <th>Stock</th>
            <th>Expiry Risk</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item._id} className="border-b hover:bg-gray-50">
              <td className="py-2">{item.name}</td>
              <td>{item.sku}</td>
              <td>{item.batches.reduce((acc, b) => acc + b.quantity, 0)}</td>
              <td>
                <span className="px-2 py-1 rounded bg-orange-100 text-orange-700 text-xs">
                  Calculating...
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;