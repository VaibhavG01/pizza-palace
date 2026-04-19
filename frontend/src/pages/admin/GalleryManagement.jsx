import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';

const GalleryManagement = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ image: '', category: 'Food' });
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/gallery');
      setImages(data);
    } catch (error) {
      console.error('Error fetching gallery', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/gallery', formData, tokenConfig);
      fetchData();
      setShowModal(false);
      setFormData({ image: '', category: 'Food' });
    } catch (error) {
      console.error('Error creating image', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this image?')) {
      try {
        await axios.delete(`http://localhost:5000/api/gallery/${id}`, tokenConfig);
        fetchData();
      } catch (error) {
        console.error('Error deleting', error);
      }
    }
  };

  const categories = ['Food', 'Interior', 'Events'];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Gallery Management</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
        >
          + Add Image
        </button>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 p-6">
        {loading ? (
          <div className="text-center py-8 text-gray-400">Loading...</div>
        ) : images.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No images in gallery.</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map(img => (
              <div key={img._id} className="relative group rounded-xl overflow-hidden border border-gray-700 h-40">
                <img src={img.image} alt={img.category} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                   <span className="text-white text-xs font-bold bg-primary/80 px-2 py-1 rounded inline-block w-max">{img.category}</span>
                   <button onClick={() => handleDelete(img._id)} className="bg-red-500 text-white text-sm py-1 rounded w-full font-bold">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-surface p-6 rounded-xl max-w-sm w-full border border-gray-800">
            <h3 className="text-xl font-bold mb-4 text-white">Add Image</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input type="url" placeholder="Image URL (Cloudinary)" required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3" />
              
              <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3">
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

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

export default GalleryManagement;
