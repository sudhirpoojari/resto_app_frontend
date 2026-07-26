import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default function AdminDashboard() {
  const [menu, setMenu] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', price: '', category: '', description: '' });
  const [timeframe, setTimeframe] = useState('day');
  const [salesReport, setSalesReport] = useState({ totalRevenue: 0, totalOrders: 0 });

  useEffect(() => {
    fetchMenu();
    fetchReport();
  }, [timeframe]);

  const fetchMenu = async () => {
    const res = await axios.get(`${API_BASE_URL}/api/menu`);
    setMenu(res.data);
  };

  const fetchReport = async () => {
    const res = await axios.get(`${API_BASE_URL}/api/reports/sales?timeframe=${timeframe}`);
    setSalesReport(res.data);
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    await axios.post(`${API_BASE_URL}/api/menu`, newItem);
    setNewItem({ name: '', price: '', category: '', description: '' });
    fetchMenu();
  };

  const toggleAvailability = async (id, isAvailable) => {
    await axios.patch(`${API_BASE_URL}/api/menu/${id}/availability`, { isAvailable: !isAvailable });
    fetchMenu();
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Control Panel</h1>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-8 border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-700">Sales Reports</h2>
          <div className="flex gap-2">
            {['day', 'month', 'year'].map(t => (
              <button 
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-4 py-1.5 rounded-lg capitalize font-medium text-sm ${
                  timeframe === t ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
            <p className="text-sm text-gray-600">Total Revenue ({timeframe})</p>
            <p className="text-2xl font-bold text-orange-600">${salesReport.totalRevenue}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600">Paid Orders ({timeframe})</p>
            <p className="text-2xl font-bold text-blue-600">{salesReport.totalOrders}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Add New Dish</h2>
          <form onSubmit={handleAddItem} className="space-y-3">
            <input 
              type="text" placeholder="Dish Name" required 
              value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })}
              className="w-full p-2 border rounded"
            />
            <input 
              type="number" placeholder="Price" required 
              value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })}
              className="w-full p-2 border rounded"
            />
            <input 
              type="text" placeholder="Category" required 
              value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })}
              className="w-full p-2 border rounded"
            />
            <textarea 
              placeholder="Description" 
              value={newItem.description} onChange={e => setNewItem({ ...newItem, description: e.target.value })}
              className="w-full p-2 border rounded"
            />
            <button className="bg-green-600 text-white px-4 py-2 rounded font-bold hover:bg-green-700">
              Save Dish
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Live Item Availability</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {menu.map(item => (
              <div key={item._id} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <p className="font-bold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
                <button 
                  onClick={() => toggleAvailability(item._id, item.isAvailable)}
                  className={`px-3 py-1 rounded text-sm font-bold ${
                    item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  {item.isAvailable ? 'Available' : 'Sold Out'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}