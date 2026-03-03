import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Menu, Instagram, Twitter, ArrowRight } from 'lucide-react';

const TOYS = [
  {
    id: 1,
    name: 'The Wooden Aviator',
    category: 'Vehicles',
    image: 'https://images.unsplash.com/photo-1596461404969-9ce20c718f1f?q=80&w=1000&auto=format&fit=crop',
    aspect: 'aspect-square',
  },
  {
    id: 2,
    name: 'Classic Rocking Horse',
    category: 'Ride-ons',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1000&auto=format&fit=crop',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 3,
    name: 'Nesting Dolls',
    category: 'Puzzles',
    image: 'https://images.unsplash.com/photo-1558877385-81a1c7e67d72?q=80&w=1000&auto=format&fit=crop',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 4,
    name: 'Vintage Train Set',
    category: 'Vehicles',
    image: 'https://images.unsplash.com/photo-1581557991964-125469da3b8a?q=80&w=1000&auto=format&fit=crop',
    aspect: 'aspect-square',
  },
  {
    id: 5,
    name: 'Hand-carved Blocks',
    category: 'Building',
    image: 'https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?q=80&w=1000&auto=format&fit=crop',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 6,
    name: 'Spinning Top',
    category: 'Classics',
    image: 'https://images.unsplash.com/photo-1500995617113-cf789362a3e1?q=80&w=1000&auto=format&fit=crop',
    aspect: 'aspect-square',
  }
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg-warm)] text-[var(--color-ink)] overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[var(--color-bg-warm)]/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="font-serif text-2xl font-bold tracking-tight">LostToys</div>
          <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
            <a href="#collection" className="hover:text-[var(--color-terracotta)] transition-colors">Collection</a>
            <a href="#philosophy" className="hover:text-[var(--color-terracotta)] transition-colors">Philosophy</a>
            <a href="#about" className="hover:text-[var(--color-terracotta)] transition-colors">About</a>
          </div>
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 px-6 md:px-12">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div style={{ y }} className="w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1558877385-81a1c7e67d72?q=80&w=2000&auto=format&fit=crop" 
              alt="Vintage toys background" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-medium text-[var(--color-olive)]"
          >
            Est. 2024 • Handcrafted
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tight mb-8"
          >
            Rediscover <br/>
            <span className="italic font-light text-[var(--color-terracotta)]">the Magic</span> <br/>
            of Play
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <a href="#collection" className="inline-flex items-center space-x-2 border-b border-[var(--color-ink)] pb-1 hover:text-[var(--color-terracotta)] hover:border-[var(--color-terracotta)] transition-all uppercase tracking-widest text-xs font-semibold">
              <span>View Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About / Split Layout */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] w-full max-w-md mx-auto oval-mask overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop" 
                alt="Craftsman working on a wooden toy" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 md:-right-12 bg-[var(--color-bg-warm)] p-6 rounded-full border border-[var(--color-ink)]/10 shadow-xl">
              <p className="font-serif italic text-2xl text-[var(--color-terracotta)]">"Made to last <br/> generations."</p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
              Crafting <span className="italic text-[var(--color-olive)]">memories</span>, one piece at a time.
            </h2>
            <div className="space-y-6 text-lg text-[var(--color-ink)]/80 font-light leading-relaxed">
              <p>
                At LostToys, we believe that the best toys don't require batteries, screens, or instruction manuals. They require imagination.
              </p>
              <p>
                Our workshop is dedicated to reviving the lost art of toy making. Using sustainably sourced woods, non-toxic natural dyes, and traditional joinery techniques, we create objects that are as beautiful to display as they are joyful to play with.
              </p>
            </div>
            <button className="mt-10 px-8 py-4 rounded-full border border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-bg-warm)] transition-colors duration-300 uppercase tracking-widest text-xs font-semibold">
              Our Story
            </button>
          </motion.div>
        </div>
      </section>

      {/* Collection Gallery */}
      <section id="collection" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
            <div>
              <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[var(--color-olive)] mb-4">Curated Selection</p>
              <h2 className="font-serif text-5xl md:text-7xl">The Heritage <br/><span className="italic text-[var(--color-terracotta)]">Collection</span></h2>
            </div>
            <a href="#" className="hidden md:inline-flex items-center space-x-2 border-b border-[var(--color-ink)] pb-1 hover:text-[var(--color-terracotta)] hover:border-[var(--color-terracotta)] transition-all uppercase tracking-widest text-xs font-semibold">
              <span>Shop All</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {TOYS.map((toy, index) => (
              <motion.div 
                key={toy.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className={`overflow-hidden mb-6 ${toy.aspect} bg-gray-100`}>
                  <img 
                    src={toy.image} 
                    alt={toy.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-2xl mb-1 group-hover:text-[var(--color-terracotta)] transition-colors">{toy.name}</h3>
                    <p className="text-sm text-[var(--color-ink)]/60 uppercase tracking-wider">{toy.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center md:hidden">
            <a href="#" className="inline-flex items-center space-x-2 border-b border-[var(--color-ink)] pb-1 hover:text-[var(--color-terracotta)] hover:border-[var(--color-terracotta)] transition-all uppercase tracking-widest text-xs font-semibold">
              <span>Shop All</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Philosophy / Marquee */}
      <section id="philosophy" className="py-24 md:py-32 overflow-hidden bg-[var(--color-ink)] text-[var(--color-bg-warm)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2 className="font-serif text-4xl md:text-5xl">Our <br/><span className="italic text-[var(--color-terracotta)]">Philosophy</span></h2>
            </div>
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold mb-4 text-[var(--color-olive)]">01. Materials</h4>
                <p className="font-light text-[var(--color-bg-warm)]/80 leading-relaxed">We source only FSC-certified hardwoods. Every piece of maple, walnut, and cherry is selected for its unique grain, ensuring no two toys are exactly alike.</p>
              </div>
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold mb-4 text-[var(--color-olive)]">02. Safety</h4>
                <p className="font-light text-[var(--color-bg-warm)]/80 leading-relaxed">Finished exclusively with natural beeswax and food-grade mineral oils. Our colors come from plant-based dyes that are entirely safe for little hands and mouths.</p>
              </div>
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold mb-4 text-[var(--color-olive)]">03. Design</h4>
                <p className="font-light text-[var(--color-bg-warm)]/80 leading-relaxed">Minimalist forms that encourage open-ended play. We design toys that serve as a blank canvas for a child's boundless imagination.</p>
              </div>
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold mb-4 text-[var(--color-olive)]">04. Longevity</h4>
                <p className="font-light text-[var(--color-bg-warm)]/80 leading-relaxed">Built to withstand years of enthusiastic play. These are heirloom pieces meant to be passed down from one generation to the next.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative flex overflow-x-hidden border-y border-[var(--color-bg-warm)]/20 py-6">
          <motion.div 
            className="whitespace-nowrap flex items-center space-x-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 20, repeat: Infinity }}
          >
            {[...Array(4)].map((_, i) => (
              <React.Fragment key={i}>
                <span className="font-serif text-4xl md:text-6xl italic">Heirloom Quality</span>
                <span className="text-2xl text-[var(--color-terracotta)]">✦</span>
                <span className="font-serif text-4xl md:text-6xl">Sustainable</span>
                <span className="text-2xl text-[var(--color-terracotta)]">✦</span>
                <span className="font-serif text-4xl md:text-6xl italic">Handcrafted</span>
                <span className="text-2xl text-[var(--color-terracotta)]">✦</span>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--color-bg-warm)] pt-24 pb-12 px-6 md:px-12 border-t border-[var(--color-ink)]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
            <div className="md:col-span-2">
              <h2 className="font-serif text-4xl md:text-5xl mb-6">LostToys</h2>
              <p className="text-[var(--color-ink)]/70 max-w-sm font-light leading-relaxed">
                Rediscovering the magic of play through beautifully crafted, sustainable wooden toys.
              </p>
            </div>
            
            <div>
              <h4 className="uppercase tracking-widest text-xs font-semibold mb-6">Explore</h4>
              <ul className="space-y-4 text-[var(--color-ink)]/70 font-light">
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors">Shop All</a></li>
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors">Journal</a></li>
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="uppercase tracking-widest text-xs font-semibold mb-6">Connect</h4>
              <ul className="space-y-4 text-[var(--color-ink)]/70 font-light">
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</a></li>
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors flex items-center gap-2"><Twitter className="w-4 h-4" /> Twitter</a></li>
                <li><a href="#" className="hover:text-[var(--color-terracotta)] transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--color-ink)]/10 text-xs text-[var(--color-ink)]/50 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} LostToys. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[var(--color-ink)] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[var(--color-ink)] transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
