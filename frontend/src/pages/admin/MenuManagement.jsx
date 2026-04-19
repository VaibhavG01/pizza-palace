import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', image: '', isVegetarian: false
  });
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [{ data: items }, { data: cats }] = await Promise.all([
        axios.get('http://localhost:5000/api/menu'),
        axios.get('http://localhost:5000/api/categories')
      ]);
      setMenuItems(items);
      setCategories(cats);
    } catch (error) {
      console.error('Error fetching data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/menu', formData, tokenConfig);
      fetchData();
      setShowModal(false);
      setFormData({ name: '', description: '', price: '', category: '', image: '', isVegetarian: false });
    } catch (error) {
      console.error('Error creating menu item', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this item?')) {
      try {
        await axios.delete(`http://localhost:5000/api/menu/${id}`, tokenConfig);
        fetchData();
      } catch (error) {
        console.error('Error deleting', error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Menu Management</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
        >
          + Add New Item
        </button>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-[#121212] border-b border-gray-800">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Veg/Non-Veg</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="text-center py-8">Loading...</td></tr>
              ) : menuItems.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8 text-gray-500">No menu items found.</td></tr>
              ) : (
                menuItems.map(item => (
                  <tr key={item._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                    <td className="px-6 py-4 font-medium text-white">{item.name}</td>
                    <td className="px-6 py-4">₹{item.price}</td>
                    <td className="px-6 py-4">{item.category?.name || 'Uncategorized'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${item.isVegetarian ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-primary'}`}>
                        {item.isVegetarian ? 'Veg' : 'Non-Veg'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-surface p-6 rounded-xl max-w-md w-full border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Add Menu Item</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input type="text" placeholder="Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3" />
              <textarea placeholder="Description" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3"></textarea>
              <input type="number" placeholder="Price" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3" />
              
              <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3">
                <option value="" disabled>{categories.length === 0 ? "⚠️ Please create a Category first!" : "Select Category"}</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>

              <input type="url" placeholder="Image URL (Cloudinary)" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3" />
              
              <div className="flex items-center">
                <input type="checkbox" id="veg" checked={formData.isVegetarian} onChange={e => setFormData({...formData, isVegetarian: e.target.checked})} className="mr-2" />
                <label htmlFor="veg" className="text-white">Vegetarian</label>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                <button type="submit" className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;
