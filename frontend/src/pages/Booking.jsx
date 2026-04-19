import { useState } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { CalendarDays, Clock, Users, Phone, MapPin } from 'lucide-react';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 2
  });
  const [status, setStatus] = useState(null); // 'submitting', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await axios.post('http://localhost:5000/api/bookings', formData);
      setStatus('success');
      
      // WhatsApp redirect logic
      const whatsappNumber = '919000000000'; // Replace with DB setting logic later if needed
      const msg = `Hello, I'd like to confirm my table reservation! 
*Name:* ${formData.name}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Guests:* ${formData.guests}`;
      
      setTimeout(() => {
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
      }, 1000);

      setFormData({ name: '', phone: '', email: '', date: '', time: '', guests: 2 });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-dark-bg">
      <Helmet>
        <title>Book a Table | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left Info Section */}
        <div className="lg:w-1/2 flex flex-col justify-center text-white">
           <h2 className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">Reservations</h2>
           <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Book a Table</h1>
           <p className="text-gray-400 mb-8 max-w-md text-lg">
             Experience the finest ambiance and authentic Italian flavors. Reserve your table ahead of time to skip the wait.
           </p>

           <div className="space-y-6">
             <div className="flex items-start">
               <div className="bg-primary/20 p-3 rounded-full mr-4 text-primary">
                 <Clock size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-xl mb-1">Opening Hours</h3>
                  <p className="text-gray-400">Mon-Sun: 11:00 AM - 11:00 PM</p>
               </div>
             </div>
             
             <div className="flex items-start">
               <div className="bg-primary/20 p-3 rounded-full mr-4 text-primary">
                 <Phone size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-xl mb-1">Contact Us</h3>
                  <p className="text-gray-400">+91 98765 43210</p>
                  <p className="text-gray-400">info@pizzapalace.com</p>
               </div>
             </div>

             <div className="flex items-start">
               <div className="bg-primary/20 p-3 rounded-full mr-4 text-primary">
                 <MapPin size={24} />
               </div>
               <div>
                  <h3 className="font-bold text-xl mb-1">Location</h3>
                  <p className="text-gray-400">123 Food Street, Bajaj Nagar,<br/>Nagpur, Maharashtra</p>
               </div>
             </div>
           </div>
        </div>

        {/* Right Form Section */}
        <div className="lg:w-1/2">
           <div className="bg-dark-surface p-8 md:p-10 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              
              {status === 'success' ? (
                <div className="text-center py-12">
                   <div className="inline-block bg-green-500/20 text-green-500 p-4 rounded-full mb-4">
                     <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                   </div>
                   <h2 className="text-2xl font-bold text-white mb-2">Booking Requested!</h2>
                   <p className="text-gray-400">We will confirm your reservation shortly via email. Redirecting to WhatsApp...</p>
                   <button onClick={() => setStatus(null)} className="mt-8 text-secondary hover:underline">Make another reservation</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Your Name</label>
                      <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Phone Number</label>
                      <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Email Address</label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2 flex items-center"><CalendarDays size={16} className="mr-2" /> Date</label>
                      <input type="date" required value={formData.date} min={new Date().toISOString().split('T')[0]} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary placeholder-gray-500" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2 flex items-center"><Clock size={16} className="mr-2" /> Time</label>
                      <input type="time" required value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2 flex items-center"><Users size={16} className="mr-2" /> Guests</label>
                      <input type="number" required min="1" max="20" value={formData.guests} onChange={e => setFormData({...formData, guests: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                    </div>
                  </div>

                  {status === 'error' && (
                    <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/50">
                      There was a problem submitting your request. Please try again.
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-primary hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors flex justify-center mt-6"
                  >
                    {status === 'submitting' ? 'Processing...' : 'Confirm Reservation'}
                  </button>
                </form>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
