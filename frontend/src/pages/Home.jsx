import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ArrowRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [specials, setSpecials] = useState([]);
  const [offers, setOffers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [gallery, setGallery] = useState([]);
  
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const numsRef = useRef([]);

  useEffect(() => {
    // Fetch dynamic data
    const fetchHomeData = async () => {
      try {
        const [menuRes, offersRes, reviewsRes, galleryRes] = await Promise.all([
          axios.get('http://localhost:5000/api/menu'),
          axios.get('http://localhost:5000/api/offers'),
          axios.get('http://localhost:5000/api/reviews'),
          axios.get('http://localhost:5000/api/gallery')
        ]);
        
        // Filter out specials and limit
        const topSpecials = menuRes.data.filter(m => m.isChefSpecial).slice(0, 3);
        setSpecials(topSpecials.length > 0 ? topSpecials : menuRes.data.slice(0, 3));
        
        // Active offers
        setOffers(offersRes.data.filter(o => o.isActive).slice(0, 2));
        
        // Approved reviews
        setReviews(reviewsRes.data.filter(r => r.status === 'approved').slice(0, 4));

        // Gallery highlights
        setGallery(galleryRes.data.slice(0, 6));
      } catch (error) {
        console.error('Error fetching home data', error);
      }
    };
    fetchHomeData();
  }, []);

  useEffect(() => {
    // Hero Animation
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', { y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 });
      
      gsap.to('.hero-bg', {
        yPercent: 30, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true }
      });
      
      // Reveal Sections
      gsap.utils.toArray('.reveal-up').forEach(section => {
        gsap.from(section, {
          y: 50, opacity: 0, duration: 0.8,
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse" }
        });
      });

      // Stats Counter (only triggered once)
      if (numsRef.current.length > 0) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: "top 90%",
          once: true,
          onEnter: () => {
            numsRef.current.forEach((el) => {
               const target = parseFloat(el.getAttribute('data-target'));
               gsap.to(el, {
                 innerHTML: target, duration: 2, ease: "power2.out",
                 snap: { innerHTML: 1 }, 
                 onUpdate: function() { el.innerHTML = Math.round(this.targets()[0].innerHTML); }
               });
            });
          }
        });
      }
    });

    return () => ctx.revert();
  }, [specials, offers, reviews, gallery]);

  return (
    <>
      <Helmet>
        <title>Pizza Palace | Authentic Wood-fired Pizzas</title>
      </Helmet>

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" ref={heroRef}>
        <div className="hero-bg absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <h2 className="hero-text text-secondary font-bold tracking-[0.2em] uppercase mb-4 text-sm md:text-base">Experience the True Taste</h2>
          <h1 className="hero-text text-5xl md:text-8xl font-serif font-bold text-white mb-6 uppercase tracking-wider drop-shadow-2xl leading-tight">
            Perfect <span className="text-primary italic">Pizzas</span><br/>Every Time
          </h1>
          <p className="hero-text text-xl md:text-2xl text-gray-300 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
            Wood-fired perfection crafted with love, bringing the authentic taste of Napoli straight to Nagpur.
          </p>
          <div className="hero-text space-x-4">
            <Link to="/menu" className="inline-block bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-transform hover:scale-105 shadow-[0_0_20px_rgba(211,47,47,0.4)]">
              Explore Our Menu
            </Link>
            <Link to="/booking" className="inline-block bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-dark-bg px-8 py-4 rounded-full font-bold transition-colors">
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS COUNTER */}
      <section className="py-16 bg-[#121212] border-y border-gray-800" ref={statsRef}>
         <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-800">
            <div>
               <div className="text-4xl md:text-5xl font-bold text-white mb-2"><span ref={el => numsRef.current[0] = el} data-target="15">0</span>+</div>
               <div className="text-secondary font-bold uppercase tracking-wider text-sm">Years Experience</div>
            </div>
            <div>
               <div className="text-4xl md:text-5xl font-bold text-white mb-2"><span ref={el => numsRef.current[1] = el} data-target="50">0</span>+</div>
               <div className="text-secondary font-bold uppercase tracking-wider text-sm">Menu Dishes</div>
            </div>
            <div>
               <div className="text-4xl md:text-5xl font-bold text-white mb-2"><span ref={el => numsRef.current[2] = el} data-target="200">0</span>+</div>
               <div className="text-secondary font-bold uppercase tracking-wider text-sm">Daily Guests</div>
            </div>
            <div>
               <div className="text-4xl md:text-5xl font-bold text-white mb-2"><span ref={el => numsRef.current[3] = el} data-target="5">0</span></div>
               <div className="text-secondary font-bold uppercase tracking-wider text-sm">Star Rating</div>
            </div>
         </div>
      </section>

      {/* 3. CHEF'S SPECIAL */}
      <section className="py-24 bg-dark-bg px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">Masterpieces</h2>
            <h1 className="text-4xl md:text-5xl text-white font-serif font-bold uppercase tracking-wider mb-6">Chef's Specials</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">Discover the exceptional flavors curated by our head chef. These signature dishes represent the pinnacle of our culinary artistry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specials.map((item, index) => (
              <div key={item._id || index} className="reveal-up bg-dark-surface rounded-2xl overflow-hidden border border-gray-800 group hover:border-gray-600 transition-all shadow-xl">
                 <div className="h-64 overflow-hidden relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">Special</div>
                 </div>
                 <div className="p-8 text-center relative pointer-events-none">
                    <h3 className="text-2xl font-bold text-white font-serif mb-2">{item.name}</h3>
                    <p className="text-secondary font-bold text-xl mb-4">₹{item.price}</p>
                    <p className="text-gray-400 text-sm line-clamp-3">{item.description}</p>
                 </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 reveal-up">
             <Link to="/menu" className="inline-flex items-center text-white hover:text-primary transition-colors font-bold group">
                View Full Menu <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
             </Link>
          </div>
        </div>
      </section>

      {/* 4. SPECIAL OFFERS */}
      {offers.length > 0 && (
        <section className="py-20 bg-[url('https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=2069&auto=format&fit=crop')] bg-fixed bg-cover bg-center relative">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="max-w-6xl mx-auto px-4 relative z-10 text-center reveal-up">
            <h2 className="text-secondary font-bold tracking-widest uppercase mb-4">Limited Time</h2>
            <h1 className="text-4xl md:text-5xl text-white font-serif font-bold uppercase mb-10">Exclusive Offers</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
               {offers.map(offer => (
                 <div key={offer._id} className="bg-primary/90 backdrop-blur-sm p-8 rounded-2xl border border-red-500 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
                    <h3 className="text-3xl font-bold text-white mb-2">{offer.title}</h3>
                    <h4 className="text-5xl font-black text-white opacity-80 mb-4">{offer.discount}</h4>
                    <p className="text-red-100 mb-6">{offer.description}</p>
                    <div className="inline-block bg-dark-bg text-secondary font-mono font-bold px-6 py-3 rounded-lg border-2 border-dashed border-secondary">
                      Code: {offer.couponCode}
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="mt-10">
              <Link to="/offers" className="text-white hover:underline">View all promotions</Link>
            </div>
          </div>
        </section>
      )}

      {/* 5. TESTIMONIALS */}
      {reviews.length > 0 && (
        <section className="py-24 bg-dark-surface px-4 border-t border-gray-800">
          <div className="max-w-7xl mx-auto text-center reveal-up">
             <h2 className="text-secondary font-bold tracking-widest uppercase mb-4">Testimonials</h2>
             <h1 className="text-4xl md:text-5xl text-white font-serif font-bold uppercase tracking-wider mb-16">What They Say</h1>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                {reviews.map(review => (
                  <div key={review._id} className="bg-[#121212] p-8 rounded-2xl border border-gray-800 relative">
                     <Quote size={40} className="absolute top-6 right-6 text-gray-800" />
                     <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                           <Star key={i} size={18} className={i < review.rating ? 'fill-secondary text-secondary' : 'text-gray-700'} />
                        ))}
                     </div>
                     <p className="text-gray-300 italic text-lg mb-6 leading-relaxed">"{review.comment}"</p>
                     <div>
                        <h4 className="text-white font-bold">{review.name}</h4>
                        <span className="text-xs text-gray-500">Verified Customer</span>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </section>
      )}

      {/* 5.5 GALLERY PREVIEW */}
      {gallery.length > 0 && (
        <section className="py-24 bg-dark-bg px-4 overflow-hidden border-t border-gray-800">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-16 reveal-up">
               <h2 className="text-secondary font-bold tracking-widest uppercase mb-4">Atmosphere</h2>
               <h1 className="text-4xl md:text-5xl text-white font-serif font-bold uppercase tracking-wider mb-6">Gallery Highlights</h1>
               <p className="text-gray-400 max-w-2xl mx-auto">A glimpse inside our kitchen and dining spaces.</p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.map((img, idx) => (
                   <div key={img._id} className={`relative overflow-hidden rounded-xl group ${idx === 0 || idx === 3 ? 'md:row-span-2 h-full' : 'h-48 md:h-64'}`}>
                      <img src={img.image} alt="Gallery view" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <span className="text-white font-bold border-2 border-white px-4 py-2 rounded-full uppercase text-xs tracking-wider">View</span>
                      </div>
                   </div>
                ))}
             </div>
             
             <div className="text-center mt-12 reveal-up">
                <Link to="/gallery" className="inline-flex items-center text-white hover:text-primary transition-colors font-bold group">
                   See Full Gallery <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
             </div>
          </div>
        </section>
      )}

      {/* 6. NEWSLETTER CTA */}
      <section className="py-24 bg-primary px-4 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
         <div className="max-w-4xl mx-auto text-center relative z-10 reveal-up">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">Join the Pizza Club</h2>
            <p className="text-red-100 mb-8 text-lg">Subscribe to our newsletter for exclusive discounts, secret menu items, and upcoming events!</p>
            <form className="flex flex-col sm:flex-row max-w-xl mx-auto gap-4" onSubmit={e => { e.preventDefault(); alert('Subscribed!')}}>
               <input type="email" placeholder="Enter your email address" required className="flex-1 bg-white border-0 px-6 py-4 rounded-full outline-none text-dark-bg font-medium" />
               <button type="submit" className="bg-dark-bg text-white hover:bg-gray-900 px-8 py-4 rounded-full font-bold transition-colors shadow-xl">
                 Subscribe
               </button>
            </form>
         </div>
      </section>

    </>
  );
};

export default Home;
