import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { SocketContext } from '../context/SocketContext';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default function KitchenDashboard() {
  const [orders, setOrders] = useState([]);
  const socket = useContext(SocketContext);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/orders/active`)
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));

    if (!socket) return;

    socket.on('new_order', (newOrder) => {
      setOrders(prev => [newOrder, ...prev]);
      const audio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
      audio.play().catch(() => {});
    });

    socket.on('order_status_updated', (updated) => {
      setOrders(prev => prev.map(o => o._id === updated._id ? updated : o));
    });

    return () => {
      socket.off('new_order');
      socket.off('order_status_updated');
    };
  }, [socket]);

  const updateStatus = async (id, status) => {
    await axios.patch(`${API_BASE_URL}/api/orders/${id}/status`, { status });
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-orange-500">Kitchen Display Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {orders.map(order => (
          <div key={order._id} className="bg-gray-800 p-5 rounded-xl border border-gray-700 shadow-md">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-3">
              <span className="text-xl font-bold text-yellow-400">Table #{order.tableNumber}</span>
              <span className={`px-2 py-1 rounded text-xs font-bold ${
                order.status === 'Pending' ? 'bg-red-500' : 'bg-blue-500'
              }`}>
                {order.status}
              </span>
            </div>

            <ul className="space-y-2 mb-4">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between text-gray-200">
                  <span>{item.name}</span>
                  <span className="font-bold">x{item.quantity}</span>
                </li>
              ))}
            </ul>

            <div className="flex gap-2 border-t border-gray-700 pt-3">
              {order.status === 'Pending' && (
                <button 
                  onClick={() => updateStatus(order._id, 'Preparing')}
                  className="w-full bg-blue-600 py-2 rounded-lg font-bold hover:bg-blue-700"
                >
                  Start Preparing
                </button>
              )}
              {order.status === 'Preparing' && (
                <button 
                  onClick={() => updateStatus(order._id, 'Ready')}
                  className="w-full bg-green-600 py-2 rounded-lg font-bold hover:bg-green-700"
                >
                  Mark Ready / Dispatch
                </button>
              )}
              {order.status === 'Ready' && (
                <button 
                  onClick={() => updateStatus(order._id, 'Served')}
                  className="w-full bg-gray-600 py-2 rounded-lg font-bold hover:bg-gray-700"
                >
                  Complete Service
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}