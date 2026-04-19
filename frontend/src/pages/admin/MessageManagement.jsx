import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuthStore from '../../store/authStore';
import { Star } from 'lucide-react';

const MessageManagement = () => {
  const [messages, setMessages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState('messages'); // 'messages' or 'reviews'
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuthStore();
  const tokenConfig = { headers: { Authorization: `Bearer ${user?.token}` } };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'messages') {
        const { data } = await axios.get('http://localhost:5000/api/messages', tokenConfig);
        setMessages(data);
      } else {
        const { data } = await axios.get('http://localhost:5000/api/reviews/admin', tokenConfig);
        setReviews(data);
      }
    } catch (error) {
      console.error('Error fetching data', error);
    } finally {
      setLoading(false);
    }
  };

  const updateMessageRead = async (id, isRead) => {
    try {
      await axios.put(`http://localhost:5000/api/messages/${id}/read`, { isRead }, tokenConfig);
      fetchData();
    } catch (error) { console.error(error); }
  };

  const deleteMessage = async (id) => {
    if (window.confirm('Delete message?')) {
      try {
        await axios.delete(`http://localhost:5000/api/messages/${id}`, tokenConfig);
        fetchData();
      } catch (error) { console.error(error); }
    }
  };

  const updateReviewStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/reviews/${id}/status`, { status }, tokenConfig);
      fetchData();
    } catch (error) { console.error(error); }
  };

  const deleteReview = async (id) => {
    if (window.confirm('Delete review?')) {
      try {
        await axios.delete(`http://localhost:5000/api/reviews/${id}`, tokenConfig);
        fetchData();
      } catch (error) { console.error(error); }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Feedback & Messages</h2>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
         <button 
           onClick={() => setActiveTab('messages')}
           className={`px-6 py-2 rounded-full font-bold text-sm transition-colors ${activeTab === 'messages' ? 'bg-primary text-white' : 'bg-dark-surface text-gray-400 border border-gray-800'}`}
         >Contact Messages</button>
         <button 
           onClick={() => setActiveTab('reviews')}
           className={`px-6 py-2 rounded-full font-bold text-sm transition-colors ${activeTab === 'reviews' ? 'bg-primary text-white' : 'bg-dark-surface text-gray-400 border border-gray-800'}`}
         >Customer Reviews</button>
      </div>

      <div className="bg-dark-surface rounded-xl border border-gray-800 overflow-hidden">
        {loading ? (
          <div className="text-center py-10 text-gray-400">Loading...</div>
        ) : activeTab === 'messages' ? (
          // Messages Table
          <table className="w-full text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-[#121212] border-b border-gray-800">
              <tr>
                <th className="px-6 py-4">Sender</th>
                <th className="px-6 py-4">Message</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? <tr><td colSpan="4" className="text-center py-6 text-gray-500">No messages found.</td></tr> : messages.map(msg => (
                <tr key={msg._id} className={`border-b border-gray-800 ${!msg.isRead ? 'bg-gray-800/50' : 'bg-transparent'}`}>
                  <td className="px-6 py-4 font-medium text-white">
                    {msg.name}<br/>
                    <span className="text-xs text-secondary">{msg.email}</span>
                  </td>
                  <td className="px-6 py-4 text-sm max-w-md">{msg.message}</td>
                  <td className="px-6 py-4">
                    {msg.isRead ? <span className="text-green-500 text-xs">Read</span> : <span className="text-yellow-500 text-xs font-bold border border-yellow-500 px-2 py-1 rounded">Unread</span>}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    {!msg.isRead && <button onClick={() => updateMessageRead(msg._id, true)} className="text-blue-400 hover:underline text-sm">Mark Read</button>}
                    <button onClick={() => deleteMessage(msg._id)} className="text-red-500 hover:underline text-sm">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          // Reviews Table
          <table className="w-full text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-[#121212] border-b border-gray-800">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4 w-32">Rating</th>
                <th className="px-6 py-4">Comment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.length === 0 ? <tr><td colSpan="5" className="text-center py-6 text-gray-500">No reviews found.</td></tr> : reviews.map(rev => (
                <tr key={rev._id} className="border-b border-gray-800 hover:bg-gray-800/30">
                  <td className="px-6 py-4 font-medium text-white">{rev.name}</td>
                  <td className="px-6 py-4 flex mt-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < rev.rating ? 'fill-secondary text-secondary' : 'text-gray-700'} />
                    ))}
                  </td>
                  <td className="px-6 py-4 text-sm max-w-sm">{rev.comment}</td>
                  <td className="px-6 py-4">
                    {rev.status === 'approved' && <span className="text-green-500 text-xs">Approved</span>}
                    {rev.status === 'pending' && <span className="text-yellow-500 text-xs">Pending</span>}
                    {rev.status === 'rejected' && <span className="text-red-500 text-xs">Rejected</span>}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    {rev.status === 'pending' && (
                      <>
                        <button onClick={() => updateReviewStatus(rev._id, 'approved')} className="text-green-500 text-sm hover:underline">Approve</button>
                        <button onClick={() => updateReviewStatus(rev._id, 'rejected')} className="text-red-500 text-sm hover:underline">Reject</button>
                      </>
                    )}
                    <button onClick={() => deleteReview(rev._id)} className="text-red-500 font-bold hover:underline">×</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MessageManagement;
