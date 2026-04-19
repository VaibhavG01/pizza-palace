import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';

const OfferManagement = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', discount: '', expiryDate: '', couponCode: '', isActive: true, image: ''
  });
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/offers');
      setOffers(data);
    } catch (error) {
      console.error('Error fetching offers', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/offers', formData, tokenConfig);
      fetchData();
      setShowModal(false);
      setFormData({ title: '', description: '', discount: '', expiryDate: '', couponCode: '', isActive: true, image: '' });
    } catch (error) {
      console.error('Error creating offer', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this offer?')) {
      try {
        await axios.delete(`http://localhost:5000/api/offers/${id}`, tokenConfig);
        fetchData();
      } catch (error) { console.error('Error deleting', error); }
    }
  };

  const toggleStatus = async (offer) => {
    try {
      await axios.put(`http://localhost:5000/api/offers/${offer._id}`, { isActive: !offer.isActive }, tokenConfig);
      fetchData();
    } catch (error) { console.error('Error updating', error); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Offer & Promos Management</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
        >
          + Add Offer
        </button>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 overflow-hidden">
        <table className="w-full text-left text-gray-300">
          <thead className="text-xs text-gray-400 uppercase bg-[#121212] border-b border-gray-800">
            <tr>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Discount</th>
              <th className="px-6 py-4">Coupon</th>
              <th className="px-6 py-4">Expiry Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
               <tr><td colSpan="6" className="text-center py-8">Loading...</td></tr>
            ) : offers.length === 0 ? (
               <tr><td colSpan="6" className="text-center py-8 text-gray-500">No offers found.</td></tr>
            ) : (
              offers.map(off => (
                <tr key={off._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                  <td className="px-6 py-4 font-medium text-white">{off.title}</td>
                  <td className="px-6 py-4 font-bold text-secondary">{off.discount}</td>
                  <td className="px-6 py-4"><span className="bg-gray-800 px-2 py-1 rounded text-xs font-mono">{off.couponCode}</span></td>
                  <td className="px-6 py-4 text-sm">{new Date(off.expiryDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                     <button onClick={() => toggleStatus(off)} className={`px-3 py-1 rounded-full text-xs font-bold ${off.isActive ? 'bg-green-500/20 text-green-500' : 'bg-gray-600/20 text-gray-500'}`}>
                       {off.isActive ? 'Active' : 'Inactive'}
                     </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(off._id)} className="text-red-500 hover:underline">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-surface p-6 rounded-xl max-w-lg w-full border border-gray-800 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4 text-white">Add New Offer</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div><label className="text-xs text-gray-400">Title</label><input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-2" /></div>
              <div><label className="text-xs text-gray-400">Description</label><textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-2"></textarea></div>
              <div><label className="text-xs text-gray-400">Discount Label (e.g. 20% OFF)</label><input type="text" required value={formData.discount} onChange={e => setFormData({...formData, discount: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-2" /></div>
              <div><label className="text-xs text-gray-400">Coupon Code</label><input type="text" required value={formData.couponCode} onChange={e => setFormData({...formData, couponCode: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-2 uppercase" /></div>
              <div><label className="text-xs text-gray-400">Expiry Date</label><input type="date" required min={new Date().toISOString().split('T')[0]} value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-2" /></div>
              <div><label className="text-xs text-gray-400">Optional Banner (Cloudinary URL)</label><input type="url" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-2" /></div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                <button type="submit" className="bg-primary px-6 py-2 rounded text-white font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferManagement;
