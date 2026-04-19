import { useState, useEffect } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/gallery');
        setImages(data);
        
        setTimeout(() => {
          gsap.fromTo('.gallery-item', 
            { y: 50, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
          );
        }, 100);
      } catch (error) {
        console.error('Error fetching gallery', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categories = ['All', 'Food', 'Interior', 'Events'];

  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-dark-bg">
      <Helmet>
        <title>Gallery | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">Our Atmosphere</h2>
          <h1 className="text-4xl md:text-6xl text-white font-serif font-bold uppercase tracking-wider mb-6">Gallery</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Take a glimpse into the Pizza Palace experience. From our sizzling wood-fired ovens to our cozy dining spaces.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
           {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)} 
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeCategory === cat ? 'bg-primary border-primary text-white' : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-400 hover:text-white'}`}
              >
                {cat}
              </button>
           ))}
        </div>

        {/* Masonry Grid Placeholder */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading gallery...</div>
        ) : filteredImages.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl font-light">No images found in this category.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredImages.map((item, index) => (
              <div 
                key={item._id} 
                className={`gallery-item relative overflow-hidden rounded-2xl cursor-pointer group ${index % 3 === 0 ? 'md:row-span-2' : ''}`}
                onClick={() => setLightboxImg(item.image)}
              >
                <img 
                  src={item.image} 
                  alt={item.category} 
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700 h-64 md:h-auto"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                   <h3 className="text-white font-bold text-xl">{item.category}</h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
          onClick={() => setLightboxImg(null)}
        >
          <button 
             onClick={() => setLightboxImg(null)}
             className="absolute top-6 right-6 text-white hover:text-primary z-10 transition-colors"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <img 
            src={lightboxImg} 
            className="max-h-[85vh] max-w-full object-contain shadow-2xl rounded-sm" 
            alt="Enlarged gallery view" 
            onClick={e => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;
