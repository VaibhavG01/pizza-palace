import { useState, useEffect } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { Star } from 'lucide-react';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/reviews');
        setReviews(data);
      } catch (error) {
        console.error('Error fetching reviews', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await axios.post('http://localhost:5000/api/reviews', formData);
      setStatus('success');
      setFormData({ name: '', rating: 5, comment: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-dark-bg">
      <Helmet>
        <title>Customer Reviews | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left: Leave a Review */}
        <div className="lg:w-1/3">
           <div className="bg-dark-surface p-8 rounded-2xl border border-gray-800 sticky top-24">
              <h2 className="text-2xl font-serif font-bold text-white mb-2">Leave a Review</h2>
              <p className="text-gray-400 mb-6">We value your feedback. Let us know about your dining experience!</p>
              
              {status === 'success' ? (
                <div className="bg-green-500/20 text-green-500 p-4 rounded-lg text-center">
                  Thank you! Your review has been submitted and is pending approval.
                  <button onClick={() => setStatus(null)} className="block mt-2 text-sm underline w-full">Write another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Your Name</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Rating</label>
                    <div className="flex gap-2">
                       {[1, 2, 3, 4, 5].map(star => (
                         <button 
                           type="button" 
                           key={star} 
                           onClick={() => setFormData({...formData, rating: star})}
                           className="focus:outline-none"
                         >
                           <Star size={28} className={star <= formData.rating ? 'fill-secondary text-secondary' : 'text-gray-600'} />
                         </button>
                       ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Comment</label>
                    <textarea required rows="4" value={formData.comment} onChange={e => setFormData({...formData, comment: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary"></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-primary hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors"
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
           </div>
        </div>

        {/* Right: Reviews List */}
        <div className="lg:w-2/3">
           <h1 className="text-4xl font-serif font-bold text-white mb-8 uppercase tracking-wider">What Our Guests Say</h1>
           
           {loading ? (
             <div className="text-center py-20 text-gray-400">Loading reviews...</div>
           ) : reviews.length === 0 ? (
             <div className="bg-dark-surface p-10 rounded-2xl border border-gray-800 text-center">
                <p className="text-gray-400 text-lg">No reviews yet. Be the first to share your experience!</p>
             </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map(review => (
                  <div key={review._id} className="bg-dark-surface p-6 rounded-2xl border border-gray-800 hover:border-gray-600 transition-colors">
                     <div className="flex justify-between items-start mb-4">
                        <div>
                           <h3 className="text-lg font-bold text-white">{review.name}</h3>
                           <span className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex">
                           {[...Array(5)].map((_, i) => (
                             <Star key={i} size={16} className={i < review.rating ? 'fill-secondary text-secondary' : 'text-gray-700'} />
                           ))}
                        </div>
                     </div>
                     <p className="text-gray-300 italic">"{review.comment}"</p>
                  </div>
                ))}
             </div>
           )}
        </div>

      </div>
    </div>
  );
};

export default Reviews;
