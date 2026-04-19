import { useState, useEffect } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [activeCategory, setActiveCategory] = useState('All');
  const [filterType, setFilterType] = useState('All'); // All, Veg, NonVeg
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ data: items }, { data: cats }] = await Promise.all([
          axios.get('http://localhost:5000/api/menu'),
          axios.get('http://localhost:5000/api/categories')
        ]);
        setMenuItems(items);
        setCategories(cats);
        
        // Minor animation after load
        setTimeout(() => {
          gsap.fromTo('.menu-card', 
            { y: 30, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
          );
        }, 100);
      } catch (error) {
        console.error('Error fetching menu', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || (item.category && item.category.name === activeCategory);
    const matchesVeg = filterType === 'All' || (filterType === 'Veg' && item.isVegetarian) || (filterType === 'NonVeg' && !item.isVegetarian);
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesVeg && matchesSearch && item.isAvailable;
  });

  return (
    <div className="min-h-screen pt-24 px-4 pb-20">
      <Helmet>
        <title>Our Menu | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl text-white font-serif font-bold uppercase tracking-wider mb-4">Our Menu</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Discover our authentic wood-fired pizzas, handcrafted pastas, and delightful desserts. Prepared fresh daily.</p>
        </div>

        {/* Filters Panel */}
        <div className="bg-dark-surface p-6 rounded-2xl border border-gray-800 mb-12 shadow-xl flex flex-col md:flex-row gap-6 justify-between items-center">
          
          <div className="flex gap-4 w-full md:w-auto">
             <input 
              type="text" 
              placeholder="Search dishes..."
              className="w-full md:w-64 bg-[#121212] border border-gray-700 text-white px-4 py-2 rounded-full focus:outline-none focus:border-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
             <button 
                onClick={() => setActiveCategory('All')} 
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === 'All' ? 'bg-primary text-white' : 'bg-[#121212] text-gray-400 hover:text-white'}`}
             >
                All
             </button>
             {categories.map(cat => (
                <button 
                  key={cat._id}
                  onClick={() => setActiveCategory(cat.name)} 
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat.name ? 'bg-primary text-white' : 'bg-[#121212] text-gray-400 hover:text-white'}`}
                >
                  {cat.name}
                </button>
             ))}
          </div>

          <div className="flex bg-[#121212] rounded-full p-1 border border-gray-800">
             <button onClick={() => setFilterType('All')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${filterType === 'All' ? 'bg-gray-700 text-white' : 'text-gray-400'}`}>Both</button>
             <button onClick={() => setFilterType('Veg')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${filterType === 'Veg' ? 'bg-green-600 text-white' : 'text-gray-400'}`}>Veg</button>
             <button onClick={() => setFilterType('NonVeg')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${filterType === 'NonVeg' ? 'bg-red-700 text-white' : 'text-gray-400'}`}>Non-Veg</button>
          </div>
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading exquisite dishes...</div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-xl font-light">No dishes found matching your criteria.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.map((item) => (
              <div 
                key={item._id} 
                className="menu-card bg-dark-surface rounded-2xl overflow-hidden border border-gray-800 group hover:border-gray-600 transition-all cursor-pointer shadow-lg hover:shadow-primary/10"
                onClick={() => setSelectedItem(item)}
              >
                <div className="h-48 overflow-hidden relative">
                   <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                   {item.isChefSpecial && (
                      <div className="absolute top-3 right-3 bg-secondary text-dark-bg text-xs font-bold px-3 py-1 rounded-full shadow-md">Chef's Special</div>
                   )}
                   <div className="absolute top-3 left-3 bg-[#121212]/80 backdrop-blur-sm border border-gray-600 text-xs font-bold px-3 py-1 rounded-full shadow-md text-white">
                      {item.isVegetarian ? <span className="text-green-500">● Veg</span> : <span className="text-red-500">● Non-Veg</span>}
                   </div>
                </div>
                <div className="p-5">
                   <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white font-serif">{item.name}</h3>
                      <span className="text-primary font-bold text-lg">₹{item.price}</span>
                   </div>
                   <p className="text-sm text-gray-400 line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Item Setup Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4 py-10" onClick={() => setSelectedItem(null)}>
           <div className="bg-dark-surface rounded-3xl max-w-2xl w-full border border-gray-800 overflow-hidden flex flex-col md:flex-row relative" onClick={e => e.stopPropagation()}>
              <button 
                 onClick={() => setSelectedItem(null)}
                 className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 z-10 hover:bg-primary transition-colors"
              >✕</button>
              
              <div className="md:w-1/2 h-64 md:h-auto">
                <img src={selectedItem.image} className="w-full h-full object-cover" alt={selectedItem.name} />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center bg-dark-surface">
                 <div className="mb-4">
                  {selectedItem.isVegetarian ? 
                    <span className="text-green-500 text-sm font-bold border border-green-500/30 px-3 py-1 rounded-full bg-green-500/10">● Vegetarian</span> : 
                    <span className="text-red-500 text-sm font-bold border border-red-500/30 px-3 py-1 rounded-full bg-red-500/10">● Non-Vegetarian</span>
                  }
                 </div>
                 <h2 className="text-3xl font-serif font-bold text-white mb-2">{selectedItem.name}</h2>
                 <p className="text-secondary font-bold text-2xl mb-4">₹{selectedItem.price}</p>
                 <p className="text-gray-300 leading-relaxed mb-6">{selectedItem.description}</p>
                 
                 <a href="/booking" className="bg-primary hover:bg-red-700 text-white text-center rounded-xl py-3 font-bold transition-transform hover:scale-105">
                   Book a Table to Order
                 </a>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
