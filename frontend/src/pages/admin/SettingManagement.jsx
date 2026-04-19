import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';

const SettingManagement = () => {
  const [settings, setSettings] = useState({
    restaurantName: '', address: '', phone: '', whatsapp: '', email: '', workingHours: '',
    socialLinks: { facebook: '', instagram: '', twitter: '' }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/settings');
        setSettings(data);
      } catch (error) { console.error(error); } finally { setLoading(false); }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await axios.put('http://localhost:5000/api/settings', settings, tokenConfig);
      setMessage('Settings updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) { 
      setMessage('Error updating settings.'); 
    } finally { setSaving(false); }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('social_')) {
      const field = name.split('_')[1];
      setSettings(prev => ({ ...prev, socialLinks: { ...prev.socialLinks, [field]: value } }));
    } else {
      setSettings(prev => ({ ...prev, [name]: value }));
    }
  };

  if (loading) return <div className="text-gray-400">Loading settings...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Global Settings</h2>
      
      {message && (
        <div className={`p-4 rounded-lg mb-6 ${message.includes('Error') ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
          {message}
        </div>
      )}

      <div className="bg-dark-surface rounded-xl border border-gray-800 p-8 max-w-4xl">
        <form onSubmit={handleSave} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* General */}
             <div>
               <h3 className="text-lg font-bold text-white mb-4 border-b border-gray-800 pb-2">General Info</h3>
               <div className="space-y-4">
                 <div><label className="text-xs text-gray-400">Restaurant Name</label><input type="text" name="restaurantName" value={settings.restaurantName} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
                 <div><label className="text-xs text-gray-400">Address</label><input type="text" name="address" value={settings.address} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
                 <div><label className="text-xs text-gray-400">Working Hours</label><input type="text" name="workingHours" value={settings.workingHours} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
               </div>
             </div>
             
             {/* Contact */}
             <div>
               <h3 className="text-lg font-bold text-white mb-4 border-b border-gray-800 pb-2">Contact Details</h3>
               <div className="space-y-4">
                 <div><label className="text-xs text-gray-400">Phone Number</label><input type="text" name="phone" value={settings.phone} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
                 <div><label className="text-xs text-gray-400">WhatsApp Number</label><input type="text" name="whatsapp" value={settings.whatsapp} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
                 <div><label className="text-xs text-gray-400">Email Address</label><input type="email" name="email" value={settings.email} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
               </div>
             </div>
          </div>

          <div>
             <h3 className="text-lg font-bold text-white mb-4 border-b border-gray-800 pb-2">Social Media Links</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div><label className="text-xs text-gray-400">Facebook URL</label><input type="url" name="social_facebook" value={settings.socialLinks?.facebook || ''} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
                <div><label className="text-xs text-gray-400">Instagram URL</label><input type="url" name="social_instagram" value={settings.socialLinks?.instagram || ''} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
                <div><label className="text-xs text-gray-400">Twitter URL</label><input type="url" name="social_twitter" value={settings.socialLinks?.twitter || ''} onChange={handleChange} className="w-full bg-[#121212] border border-gray-700 text-white rounded p-3 focus:border-primary outline-none" /></div>
             </div>
          </div>

          <div className="pt-4 border-t border-gray-800">
             <button type="submit" disabled={saving} className="bg-primary hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
               {saving ? 'Saving...' : 'Save Settings'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingManagement;
