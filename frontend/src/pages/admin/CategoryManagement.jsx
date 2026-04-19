import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', image: '' });
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/categories');
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/categories', formData, tokenConfig);
      fetchData();
      setShowModal(false);
      setFormData({ name: '', image: '' });
    } catch (error) {
      console.error('Error creating category', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this category?')) {
      try {
        await axios.delete(`http://localhost:5000/api/categories/${id}`, tokenConfig);
        fetchData();
      } catch (error) {
        console.error('Error deleting', error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Category Management</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
        >
          + Add Category
        </button>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 overflow-hidden">
        <table className="w-full text-left text-gray-300">
          <thead className="text-xs text-gray-400 uppercase bg-[#121212] border-b border-gray-800">
            <tr>
              <th className="px-6 py-4">Category Name</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
               <tr><td colSpan="2" className="text-center py-8">Loading...</td></tr>
            ) : categories.length === 0 ? (
               <tr><td colSpan="2" className="text-center py-8">No categories found.</td></tr>
            ) : (
              categories.map(cat => (
                <tr key={cat._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                  <td className="px-6 py-4 font-medium text-white">{cat.name}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(cat._id)} className="text-red-500 hover:underline">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-surface p-6 rounded-xl max-w-sm w-full border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Add Category</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input type="text" placeholder="Category Name (e.g., Pizzas)" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3" />
              <input type="url" placeholder="Image URL (Optional)" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3" />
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

export default CategoryManagement;
