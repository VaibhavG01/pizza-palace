import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/bookings', tokenConfig);
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status: newStatus }, tokenConfig);
      fetchData(); // refresh list
    } catch (error) {
      console.error('Error updating status', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking entirely?')) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/${id}`, tokenConfig);
        fetchData();
      } catch (error) {
        console.error('Error deleting', error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Booking Management</h2>
        <div className="text-gray-400 text-sm">
           Manage all incoming reservations
        </div>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-[#121212] border-b border-gray-800">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Guests</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="text-center py-8">Loading...</td></tr>
              ) : bookings.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-8 text-gray-500">No bookings found.</td></tr>
              ) : (
                bookings.map(booking => (
                  <tr key={booking._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                    <td className="px-6 py-4 font-medium text-white">{booking.name}</td>
                    <td className="px-6 py-4">
                       {new Date(booking.date).toLocaleDateString()} <br />
                       <span className="text-secondary">{booking.time}</span>
                    </td>
                    <td className="px-6 py-4 text-center">{booking.guests}</td>
                    <td className="px-6 py-4">
                       {booking.phone} <br />
                       <span className="text-xs text-gray-500">{booking.email}</span>
                    </td>
                    <td className="px-6 py-4">
                       {booking.status === 'pending' && <span className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold">Pending</span>}
                       {booking.status === 'confirmed' && <span className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-xs font-bold">Confirmed</span>}
                       {booking.status === 'cancelled' && <span className="bg-red-500/20 text-red-500 px-3 py-1 rounded-full text-xs font-bold">Cancelled</span>}
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      {booking.status === 'pending' && (
                        <>
                          <button onClick={() => updateStatus(booking._id, 'confirmed')} className="text-green-500 hover:text-green-400">Confirm</button>
                          <button onClick={() => updateStatus(booking._id, 'cancelled')} className="text-yellow-500 hover:text-yellow-400">Cancel</button>
                        </>
                      )}
                      
                      <button onClick={() => handleDelete(booking._id)} className="text-red-500 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BookingManagement;
