import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default function CustomerMenu() {
  const query = new URLSearchParams(useLocation().search);
  const tableNumber = query.get('table') || 1;

  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/menu`)
      .then(res => setMenu(res.data.filter(item => item.isAvailable)))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (item) => {
    const existing = cart.find(c => c._id === item._id);
    if (existing) {
      setCart(cart.map(c => c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return alert("Cart is empty");
    
    const payload = {
      tableNumber,
      items: cart.map(i => ({ menuItem: i._id, name: i.name, price: i.price, quantity: i.quantity })),
      totalAmount: total,
      paymentMethod
    };

    try {
      await axios.post(`${API_BASE_URL}/api/orders`, payload);
      setOrderSubmitted(true);
      setCart([]);
    } catch (err) {
      alert("Order placement failed!");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-gray-50 min-h-screen">
      <header className="bg-orange-600 text-white p-4 rounded-xl mb-4 text-center shadow-lg">
        <h1 className="text-xl font-bold">Restaurant Ordering</h1>
        <p className="text-sm opacity-90">Table #{tableNumber}</p>
      </header>

      {orderSubmitted ? (
        <div className="bg-green-100 text-green-800 p-6 rounded-xl text-center border border-green-300">
          <h2 className="text-2xl font-bold mb-2">Order Received! 🎉</h2>
          <p>Your order has been sent directly to the kitchen.</p>
          {paymentMethod === 'QR_Code' && (
            <div className="mt-4 flex flex-col items-center bg-white p-4 rounded-lg shadow">
              <p className="font-semibold mb-2 text-gray-800">Scan to pay ${total}</p>
              <QRCodeSVG value={`upi://pay?pa=restaurant@upi&pn=Restaurant&am=${total}`} size={160} />
            </div>
          )}
          <button 
            onClick={() => setOrderSubmitted(false)}
            className="mt-6 bg-orange-600 text-white px-4 py-2 rounded-lg font-bold"
          >
            Order More
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            <h2 className="text-lg font-bold text-gray-800">Menu Items</h2>
            {menu.map(item => (
              <div key={item._id} className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm border">
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-gray-500 text-sm">${item.price}</p>
                </div>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-orange-600 text-white px-3 py-1 rounded-lg text-sm font-semibold hover:bg-orange-700"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className="bg-white p-4 rounded-xl shadow-md border sticky bottom-4">
              <h3 className="font-bold border-b pb-2 text-gray-800">Your Cart</h3>
              {cart.map(i => (
                <div key={i._id} className="flex justify-between text-sm my-2 text-gray-700">
                  <span>{i.name} x {i.quantity}</span>
                  <span>${i.price * i.quantity}</span>
                </div>
              ))}
              
              <div className="border-t pt-2 mt-2 font-bold flex justify-between text-gray-900">
                <span>Total:</span>
                <span>${total}</span>
              </div>

              <div className="mt-3">
                <label className="text-xs font-semibold text-gray-600">Payment Option:</label>
                <select 
                  value={paymentMethod} 
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full mt-1 p-2 border rounded-md text-sm"
                >
                  <option value="Cash">Cash to Waiter</option>
                  <option value="QR_Code">Online QR Code Payment</option>
                </select>
              </div>

              <button 
                onClick={handlePlaceOrder}
                className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700"
              >
                Send Order to Kitchen
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}