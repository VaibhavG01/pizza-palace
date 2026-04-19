import { useState, useEffect } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { TagIcon, Copy, CheckCircle } from 'lucide-react';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/offers');
        // Only show active offers
        setOffers(data.filter(off => off.isActive && new Date(off.expiryDate) > new Date()));
      } catch (error) {
        console.error('Error fetching offers', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  const handleCopy = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-dark-bg">
      <Helmet>
        <title>Special Offers | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">Save More</h2>
          <h1 className="text-4xl md:text-6xl text-white font-serif font-bold uppercase tracking-wider mb-6">Special Offers</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Don't miss out on these exclusive, limited-time deals designed to make your dining experience even more satisfying.</p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading exclusive deals...</div>
        ) : offers.length === 0 ? (
          <div className="bg-dark-surface p-12 rounded-2xl border border-gray-800 text-center max-w-2xl mx-auto">
             <TagIcon size={48} className="mx-auto text-gray-600 mb-4" />
             <h3 className="text-2xl text-white font-bold mb-2">No Active Offers Right Now.</h3>
             <p className="text-gray-400">Check back later or subscribe to our newsletter for surprise coupons!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {offers.map(offer => {
               const expires = new Date(offer.expiryDate);
               const daysLeft = Math.ceil((expires - new Date()) / (1000 * 60 * 60 * 24));
               
               return (
                 <div key={offer._id} className="relative bg-dark-surface rounded-2xl border border-gray-800 overflow-hidden shadow-2xl flex flex-col">
                   <div className="h-40 overflow-hidden w-full relative bg-[#121212]">
                      {offer.image ? (
                        <img src={offer.image} className="w-full h-full object-cover" alt="Offer Banner" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-primary/30 to-[#121212]">
                           <span className="text-primary font-bold text-4xl">{offer.discount}</span>
                           <span className="text-white text-sm uppercase font-bold tracking-widest">Discount</span>
                        </div>
                      )}
                      
                      {daysLeft <= 3 && daysLeft > 0 && (
                        <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]">
                          Ending in {daysLeft} Days!
                        </div>
                      )}
                   </div>
                   
                   <div className="p-8 flex-1 flex flex-col border-t-2 border-dashed border-gray-700">
                     <h3 className="text-2xl font-bold font-serif text-white mb-2">{offer.title}</h3>
                     <p className="text-gray-400 mb-8 flex-1">{offer.description}</p>
                     
                     <div className="flex flex-col sm:flex-row items-center justify-between bg-[#121212] p-2 pr-2 sm:pr-4 rounded-xl border border-gray-700 mt-auto">
                        <div className="py-2 px-4 w-full sm:w-auto text-center font-mono font-bold text-secondary text-lg border-b sm:border-b-0 sm:border-r border-gray-700 mb-2 sm:mb-0">
                           {offer.couponCode}
                        </div>
                        <button 
                          onClick={() => handleCopy(offer.couponCode, offer._id)}
                          className="w-full sm:w-auto flex items-center justify-center py-2 px-4 rounded-lg bg-primary/20 hover:bg-primary text-primary hover:text-white transition-colors"
                        >
                          {copiedId === offer._id ? <><CheckCircle size={18} className="mr-2" /> Copied</> : <><Copy size={18} className="mr-2" /> Copy Code</>}
                        </button>
                     </div>
                   </div>
                 </div>
               );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Offers;
