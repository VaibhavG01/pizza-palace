import { useState } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await axios.post('http://localhost:5000/api/messages', formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-dark-bg">
      <Helmet>
        <title>Contact Us | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">Get in Touch</h2>
          <h1 className="text-4xl md:text-6xl text-white font-serif font-bold uppercase tracking-wider mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Have questions, special requests, or just want to say hi? We'd love to hear from you!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           
           {/* Contact Info & Map */}
           <div className="space-y-8">
              <div className="bg-dark-surface p-8 rounded-2xl border border-gray-800">
                 <h3 className="text-2xl font-serif font-bold text-white mb-6">Contact Information</h3>
                 <ul className="space-y-6">
                    <li className="flex items-start">
                      <div className="bg-primary/20 p-3 rounded-full mr-4 text-primary"><MapPin size={24} /></div>
                      <div>
                         <h4 className="font-bold text-white mb-1">Our Location</h4>
                         <p className="text-gray-400">123 Food Street, Bajaj Nagar, Nagpur, Maharashtra 440010</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-primary/20 p-3 rounded-full mr-4 text-primary"><Phone size={24} /></div>
                      <div>
                         <h4 className="font-bold text-white mb-1">Phone Number</h4>
                         <p className="text-gray-400">+91 98765 43210</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-primary/20 p-3 rounded-full mr-4 text-primary"><Mail size={24} /></div>
                      <div>
                         <h4 className="font-bold text-white mb-1">Email Address</h4>
                         <p className="text-gray-400">info@pizzapalace.com</p>
                      </div>
                    </li>
                 </ul>
              </div>

              {/* Google Maps Embed */}
              <div className="h-64 rounded-2xl overflow-hidden border border-gray-800">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.417094406!2d78.9791480072535!3d21.161085869408012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                ></iframe>
              </div>
           </div>

           {/* Contact Form */}
           <div className="bg-dark-surface p-8 md:p-10 rounded-2xl border border-gray-800 h-fit">
              <h3 className="text-2xl font-serif font-bold text-white mb-6">Send us a Message</h3>
              
              {status === 'success' ? (
                <div className="bg-green-500/20 text-green-500 p-6 rounded-xl text-center">
                  <h4 className="font-bold text-xl mb-2">Message Sent!</h4>
                  <p>Thank you for reaching out. We will get back to you as soon as possible.</p>
                  <button onClick={() => setStatus(null)} className="mt-6 border border-green-500 px-6 py-2 rounded-full hover:bg-green-500 hover:text-white transition-colors">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Your Name</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Email Address</label>
                      <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm mb-2">Phone Number</label>
                      <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Your Message</label>
                    <textarea required rows="5" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-primary"></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/50">
                      There was a problem sending your message. Please try again.
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-primary hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
           </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
