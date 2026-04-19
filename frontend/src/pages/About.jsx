import { Helmet } from 'react-helmet-async';
import { ChefHat, Award, Clock } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-24 px-4 pb-20 bg-dark-bg">
      <Helmet>
        <title>About Us | Pizza Palace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Hero Segment */}
        <div className="text-center mb-20">
          <h2 className="text-secondary font-bold text-sm tracking-widest uppercase mb-4">The Journey</h2>
          <h1 className="text-4xl md:text-6xl text-white font-serif font-bold uppercase tracking-wider mb-6">Our Story</h1>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Born from a passion for authentic Italian culture, Pizza Palace started in 2010 as a small, humble wood-fired oven joint. 
            Today, it stands as the cornerstone of authentic pizzas in Nagpur, combining generational recipes with phenomenal, locally sourced ingredients.
          </p>
        </div>

        <div className="w-full flex flex-col md:flex-row gap-8 mb-24">
           {/* Image */}
           <div className="md:w-1/2 rounded-2xl overflow-hidden shadow-2xl relative h-[400px]">
             <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1974" alt="Restaurant interior" className="w-full h-full object-cover" />
           </div>
           
           {/* Text */}
           <div className="md:w-1/2 flex flex-col justify-center">
             <h3 className="text-3xl font-serif text-white mb-6">A Tradition of Taste</h3>
             <p className="text-gray-400 mb-6 leading-relaxed">
               We believe that great food brings people together. Our dough is rested for 48 hours to ensure that perfect, airy crust. 
               Our tomatoes are hand-crushed, and our cheeses are imported directly from artisan producers.
             </p>
             <p className="text-gray-400 leading-relaxed">
               But beyond the ingredients, it’s the love and fiery soul of our culinary team that transforms a simple meal into 
               an unforgettable culinary experience. Welcome to our dining room; welcome to our family.
             </p>
           </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-24">
           <div className="bg-dark-surface p-10 rounded-2xl border border-gray-800 text-center flex flex-col items-center">
             <div className="bg-primary/20 p-4 rounded-full text-primary mb-6">
                <ChefHat size={32} />
             </div>
             <h4 className="text-xl font-bold text-white mb-3">Master Chefs</h4>
             <p className="text-gray-400">Our chefs are trained in the classic Neapolitan traditions, ensuring every pie is authentic.</p>
           </div>
           <div className="bg-dark-surface p-10 rounded-2xl border border-gray-800 text-center flex flex-col items-center">
             <div className="bg-primary/20 p-4 rounded-full text-primary mb-6">
                <Clock size={32} />
             </div>
             <h4 className="text-xl font-bold text-white mb-3">48-Hour Fermentation</h4>
             <p className="text-gray-400">Patience is our secret ingredient. A slow rise makes our crust unforgettably light.</p>
           </div>
           <div className="bg-dark-surface p-10 rounded-2xl border border-gray-800 text-center flex flex-col items-center border-t-4 border-t-secondary">
             <div className="bg-primary/20 p-4 rounded-full text-primary mb-6">
                <Award size={32} />
             </div>
             <h4 className="text-xl font-bold text-white mb-3">Award Winning</h4>
             <p className="text-gray-400">Voted "Best Authentic Pizza in Maharashtra" by Culinary Digest for 3 consecutive years.</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default About;
