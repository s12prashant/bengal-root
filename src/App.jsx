import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Heart, 
  Search, 
  ArrowRight, 
  Instagram, 
  ChevronRight, 
  Minus, 
  Plus,
  Volume2,
  VolumeX,
  MessageCircle, 
  Send,          
  Sparkles,      
  Loader2        
} from 'lucide-react';

/* --------------------------------------------------------------------------
  GEMINI API UTILITIES
  --------------------------------------------------------------------------
*/

const apiKey = ""; // The execution environment provides this key

const callGemini = async (prompt, systemInstruction = "") => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Mymoshkar, I am having trouble connecting to the loom of knowledge right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The threads are tangled. Please try asking again in a moment.";
  }
};

/* --------------------------------------------------------------------------
  ASSETS & DATA CONFIGURATION 
  --------------------------------------------------------------------------
*/

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=2560&auto=format&fit=crop", 
  saree: "https://images.unsplash.com/photo-1610189012906-47833822852d?q=80&w=1000&auto=format&fit=crop", 
  kurta: "https://images.unsplash.com/photo-1631248055158-b4b23855f32a?q=80&w=1000&auto=format&fit=crop", 
  kurti: "https://images.unsplash.com/photo-1583391733958-e04e9a0e63e5?q=80&w=1000&auto=format&fit=crop", 
  ornaments: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop", 
  story: "https://images.unsplash.com/photo-1622652680689-14df3ba84297?q=80&w=1000&auto=format&fit=crop", 
  texture: "https://www.transparenttextures.com/patterns/cream-paper.png" 
};

const CATEGORIES = [
  { id: 1, title: "Saree", sub: "শাড়ি", img: IMAGES.saree, desc: "Six yards of grace" },
  { id: 2, title: "Kurta", sub: "পাঞ্জাবি", img: IMAGES.kurta, desc: "Timeless elegance" },
  { id: 3, title: "Kurti", sub: "কুর্তি", img: IMAGES.kurti, desc: "Modern heritage" },
  { id: 4, title: "Ornaments", sub: "গহনা", img: IMAGES.ornaments, desc: "Golden memories" },
];

const NEW_ARRIVALS = [
  { id: 101, name: "Jamdani Noir", price: 4500, type: "Saree", origin: "Weaved in Dhaniakhali", img: "https://images.unsplash.com/photo-1605367628886-89ba1138b365?w=600&q=80" },
  { id: 102, name: "Mulmul Breeze", price: 2200, type: "Kurti", origin: "Cotton from Phulia", img: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80" },
  { id: 103, name: "Festive Silk", price: 3800, type: "Kurta", origin: "Silk from Murshidabad", img: "https://images.unsplash.com/photo-1565074219491-b668045330e8?w=600&q=80" },
  { id: 104, name: "Temple Gold", price: 1500, type: "Earrings", origin: "Handcrafted in Bowbazar", img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=600&q=80" },
  { id: 105, name: "Kantha Stitch", price: 5600, type: "Saree", origin: "Stitched in Santiniketan", img: "https://images.unsplash.com/photo-1616016768393-27e5c69b61d6?w=600&q=80" },
];

/* --------------------------------------------------------------------------
  COMPONENTS 
  --------------------------------------------------------------------------
*/

const AlponaDivider = ({ className = "" }) => (
  <div className={`flex justify-center items-center py-8 opacity-60 ${className}`}>
    <svg width="240" height="40" viewBox="0 0 240 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M120 0C120 0 100 10 100 20C100 30 110 40 120 40C130 40 140 30 140 20C140 10 120 0 120 0Z" fill="#7C1E2D"/>
      <path d="M90 20C90 20 80 10 70 10C60 10 50 20 50 20C50 20 60 30 70 30C80 30 90 20 90 20Z" fill="#7C1E2D"/>
      <path d="M150 20C150 20 160 10 170 10C180 10 190 20 190 20C190 20 180 30 170 30C160 30 150 20 150 20Z" fill="#7C1E2D"/>
      <path d="M40 20H0" stroke="#C39B4C" strokeWidth="2"/>
      <path d="M240 20H200" stroke="#C39B4C" strokeWidth="2"/>
      <circle cx="20" cy="20" r="3" fill="#C39B4C"/>
      <circle cx="220" cy="20" r="3" fill="#C39B4C"/>
    </svg>
  </div>
);

// Updated Button to use font-serif for a more premium/bengali feel
const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const baseStyle = "font-serif uppercase tracking-widest text-[14px] font-medium py-4 px-8 transition-all duration-300 ease-out";
  const variants = {
    primary: "bg-[#7C1E2D] text-white hover:bg-[#5e1622]", 
    outline: "border border-[#2D1F16] text-[#2D1F16] hover:bg-[#2D1F16] hover:text-[#FAF6EF]",
    text: "text-[#2D1F16] border-b border-[#2D1F16] hover:text-[#7C1E2D] hover:border-[#7C1E2D] pb-1 px-0",
    gemini: "bg-gradient-to-r from-[#2D1F16] to-[#4a3b32] text-[#FAF6EF] hover:from-[#7C1E2D] hover:to-[#5e1622] border-none"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

/* --------------------------------------------------------------------------
  AI FEATURE: INSTAGRAM CAPTION GENERATOR
  --------------------------------------------------------------------------
*/

const CaptionGenerator = ({ productName, productOrigin }) => {
  const [caption, setCaption] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateCaption = async () => {
    setLoading(true);
    const systemPrompt = "You are a social media manager for 'Bengal Roots', a luxury Bengali fashion brand. Write a short, poetic, and aesthetic Instagram caption for a product. Use emojis like ✨, 🥀, 🏛️. Include hashtags like #BengalFashion #Handloom.";
    const userPrompt = `Write a caption for a product named "${productName}" which is ${productOrigin}. Keep it under 280 characters.`;
    
    const result = await callGemini(userPrompt, systemPrompt);
    setCaption(result);
    setLoading(false);
  };

  return (
    <div className="mt-3">
      {!caption && !loading && (
        <button 
          onClick={generateCaption}
          // Updated to font-serif
          className="flex items-center gap-2 font-serif text-[11px] uppercase tracking-widest text-[#7C1E2D] hover:text-[#2D1F16] transition-colors border border-[#7C1E2D]/20 px-3 py-1.5 rounded-full"
        >
          <Sparkles size={12} />
          Generate Caption
        </button>
      )}
      
      {loading && (
        <div className="flex items-center gap-2 text-xs text-[#2D1F16]/60 italic animate-pulse font-serif">
          <Loader2 size={12} className="animate-spin" />
          Weaving words...
        </div>
      )}

      {caption && (
        <div className="bg-[#E1DCD2]/30 p-3 rounded-lg border border-[#C39B4C]/20 animate-fade-in">
          <p className="text-xs font-serif italic text-[#2D1F16] leading-relaxed">
            "{caption}"
          </p>
          <div className="flex justify-end mt-2">
             <button 
               onClick={() => { navigator.clipboard.writeText(caption); }}
               className="text-[10px] uppercase text-[#7C1E2D] font-medium hover:underline font-serif"
             >
               Copy
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* --------------------------------------------------------------------------
  AI FEATURE: BENGAL STYLIST CHATBOT
  --------------------------------------------------------------------------
*/

const StylistChat = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Nomoshkar! I am your personal Bengal Stylist. Ask me about draping styles, jewelry pairings, or the history of our weaves.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const systemPrompt = `
      You are an expert Bengali Fashion Stylist for a premium brand called 'Bengal Roots'.
      Your tone is elegant, culturally rich, and warm. You mix English with occasional Bengali phrases (like 'Nomoshkar', 'Bah', 'Opurbo').
      You have deep knowledge of Saree draping (Atpoure, Modern), Kurta styling, and traditional jewelry (Shakha Pola, Nath).
      When asked about styling, give specific, sophisticated advice.
      Keep responses concise (under 3 sentences usually).
    `;

    const responseText = await callGemini(userMessage, systemPrompt);

    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
      <div className="bg-[#FAF6EF] w-[350px] h-[500px] shadow-2xl border border-[#2D1F16]/10 flex flex-col rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#2D1F16] p-4 flex justify-between items-center text-[#FAF6EF]">
          <div className="flex items-center gap-3">
            <div className="bg-[#C39B4C] p-1.5 rounded-full">
              <Sparkles size={16} className="text-[#2D1F16]" />
            </div>
            <div>
              <h3 className="font-serif text-lg leading-none">Bengal Stylist</h3>
              <span className="text-[10px] uppercase tracking-widest opacity-70 font-serif">AI Powered</span>
            </div>
          </div>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-texture">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 text-sm font-sans leading-relaxed rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-[#7C1E2D] text-white rounded-br-none' 
                  : 'bg-[#E1DCD2] text-[#2D1F16] rounded-bl-none border border-[#2D1F16]/5'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="bg-[#E1DCD2] p-3 rounded-lg rounded-bl-none">
                 <Loader2 size={16} className="animate-spin text-[#2D1F16]" />
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-[#2D1F16]/10 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about styling..."
            className="flex-1 bg-transparent text-sm text-[#2D1F16] outline-none placeholder-[#2D1F16]/40 font-sans"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="text-[#7C1E2D] hover:scale-110 transition-transform disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
  CART DRAWER
  --------------------------------------------------------------------------
*/

const CartDrawer = ({ isOpen, onClose }) => {
  // Mock cart items state to allow interaction
  const [cartItems, setCartItems] = useState([
    { id: 101, name: "Jamdani Noir", price: 4500, type: "Saree", origin: "Weaved in Dhaniakhali", img: "https://images.unsplash.com/photo-1605367628886-89ba1138b365?w=600&q=80", size: "M" },
    { id: 104, name: "Temple Gold", price: 1500, type: "Earrings", origin: "Handcrafted in Bowbazar", img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=600&q=80", size: "One Size" }
  ]);

  return (
    <div className={`fixed inset-0 z-50 transform transition-all duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'}`}>
      <div 
        className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onClose}
      />
      
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-[#FAF6EF] shadow-2xl flex flex-col transform transition-transform duration-500 delay-75 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-[#2D1F16]/10">
          <div>
            <span className="font-bengali text-[#7C1E2D] block text-sm mb-1">আপনার ঝুড়ি</span>
            <h2 className="font-serif text-2xl text-[#2D1F16]">Your Cart ({cartItems.length})</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#E1DCD2] rounded-full transition-colors">
            <X size={24} className="text-[#2D1F16]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="w-24 h-32 bg-gray-200 overflow-hidden relative">
                <img src={item.img} className="w-full h-full object-cover" alt="item" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-lg text-[#2D1F16]">{item.name}</h3>
                    <span className="font-sans text-sm font-medium">₹{item.price}</span>
                  </div>
                  <p className="text-xs text-[#7C1E2D] font-serif italic mt-1">{item.origin}</p>
                  <p className="text-sm text-[#2D1F16]/60 mt-1">Size: {item.size}</p>
                  
                  {/* AI Feature Injection */}
                  <CaptionGenerator productName={item.name} productOrigin={item.origin} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-[#2D1F16]/10 bg-[#FAF6EF]">
          <div className="flex justify-between mb-4 font-serif text-xl">
            <span>Subtotal</span>
            <span>₹6,000</span>
          </div>
          <p className="text-xs text-[#2D1F16]/60 mb-6 font-sans">Shipping & taxes calculated at checkout.</p>
          <Button className="w-full">Checkout</Button>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
  MAIN APP COMPONENT 
  --------------------------------------------------------------------------
*/

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false); // State for AI Chat
  const scrollRef = useRef(null);

  // Handle Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#2D1F16] font-sans selection:bg-[#7C1E2D] selection:text-white relative">
      {/* Inject Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500&family=Noto+Serif+Bengali:wght@400;500;600&display=swap');
        
        .font-serif { font-family: 'Cormorant Garamond', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-bengali { font-family: 'Noto Serif Bengali', serif; }
        
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        html { scroll-behavior: smooth; }

        .bg-texture {
          background-image: url("https://www.transparenttextures.com/patterns/cream-paper.png");
          opacity: 0.5;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-500 border-b border-transparent ${isScrolled ? 'bg-[#FAF6EF]/95 backdrop-blur-md py-4 shadow-sm border-[#2D1F16]/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          {/* Left Menu */}
          <div className="flex items-center gap-8">
            <button className="lg:hidden p-2">
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-[#2D1F16]' : 'text-[#FAF6EF] lg:text-[#2D1F16]'}`} />
            </button>
            <div className={`hidden lg:flex gap-8 text-[13px] uppercase tracking-widest font-medium ${isScrolled ? 'text-[#2D1F16]' : 'text-[#FAF6EF]'}`}>
              <a href="#shop" className="hover:text-[#C39B4C] transition-colors">Shop</a>
              <a href="#collections" className="hover:text-[#C39B4C] transition-colors">Collections</a>
              <a href="#story" className="hover:text-[#C39B4C] transition-colors">Journal</a>
            </div>
          </div>

          {/* Logo */}
          <div className={`absolute left-1/2 transform -translate-x-1/2 text-center transition-colors duration-300 ${isScrolled ? 'text-[#2D1F16]' : 'text-[#FAF6EF]'}`}>
            <h1 className="font-serif text-3xl lg:text-4xl tracking-tighter font-medium">BENGAL ROOTS</h1>
          </div>

          {/* Right Icons */}
          <div className={`flex items-center gap-6 ${isScrolled ? 'text-[#2D1F16]' : 'text-[#FAF6EF]'}`}>
            <button 
              onClick={() => setIsAudioPlaying(!isAudioPlaying)}
              className="hidden md:flex items-center gap-2 group"
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-70" />}
              <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0">Sound of Bengal</span>
            </button>

            <button className="hidden md:block hover:scale-110 transition-transform"><Search className="w-5 h-5" /></button>
            <button onClick={() => setIsCartOpen(true)} className="hover:scale-110 transition-transform relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#7C1E2D] rounded-full"></span>
            </button>
            <span className="text-xs font-serif italic border border-current px-2 py-0.5 rounded-full ml-2 opacity-80 cursor-pointer">EN / BN</span>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* AI Stylist Chat Widget */}
      <StylistChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      
      {/* Floating Chat Button */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          // Updated to font-serif
          className="fixed bottom-6 right-6 z-40 bg-[#2D1F16] text-[#FAF6EF] p-4 rounded-full shadow-xl hover:scale-110 transition-transform group flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap text-xs uppercase tracking-widest font-serif">
            Ask Stylist
          </span>
        </button>
      )}

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Bengali Fashion" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-[#FAF6EF] pt-20">
          <span className="font-bengali text-xl md:text-3xl mb-4 tracking-wider text-[#C39B4C] drop-shadow-md">বাঙালির ঐতিহ্য, বাংলার গর্ব</span>
          <h2 className="font-serif text-6xl md:text-8xl font-medium tracking-tight mb-6 leading-none">
            Bengal, <br className="md:hidden" /> Worn with Pride.
          </h2>
          <p className="max-w-md font-sans text-sm md:text-base opacity-90 mb-10 leading-relaxed font-light">
            Bringing the soul of Calcutta's handloom heritage into modern everyday fashion. 
            Crafted by artisans from Phulia to Bishnupur.
          </p>
          <div className="flex gap-4">
            <Button variant="primary" className="bg-[#FAF6EF] text-[#2D1F16] hover:bg-[#C39B4C] hover:text-white border-none">
              Shop Saree
            </Button>
            <Button variant="outline" className="border-[#FAF6EF] text-[#FAF6EF] hover:bg-[#FAF6EF] hover:text-[#2D1F16]">
              Our Story
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-[#FAF6EF] animate-bounce flex flex-col items-center gap-2">
          <span className="font-bengali text-xs opacity-80">নিচে দেখুন</span>
          <ArrowRight className="w-6 h-6 rotate-90" />
        </div>
      </section>

      {/* Marquee / Brand Values */}
      <div className="bg-[#2D1F16] text-[#C39B4C] py-4 overflow-hidden whitespace-nowrap border-b border-[#C39B4C]/20 relative">
        <div className="flex gap-12 items-center justify-center animate-pulse font-serif italic text-lg tracking-widest">
          <span>Handwoven in Bengal</span>
          <span>•</span>
          <span className="font-bengali not-italic">খাঁটি তাঁত</span>
          <span>•</span>
          <span>Modern Silhouette</span>
          <span>•</span>
          <span>Cultural Heritage</span>
          <span>•</span>
          <span className="font-bengali not-italic">বাংলার সংস্কৃতি</span>
        </div>
      </div>

      <AlponaDivider className="mt-12" />

      {/* Category Grid */}
      <section id="shop" className="max-w-[1400px] mx-auto px-4 md:px-6 pb-24 pt-8">
        <div className="text-center mb-16">
          <h3 className="font-serif text-4xl md:text-5xl text-[#2D1F16] mb-3">Our Collections</h3>
          <p className="font-bengali text-[#7C1E2D] text-lg opacity-80">ঐতিহ্যের স্পর্শে আধুনিকতা</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="group relative h-[400px] md:h-[600px] overflow-hidden cursor-pointer">
              <img 
                src={cat.img} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-[#FAF6EF] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="font-bengali text-2xl mb-2 block text-[#C39B4C] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {cat.sub}
                </span>
                <h4 className="font-serif text-4xl md:text-5xl mb-2">{cat.title}</h4>
                <div className="h-[1px] w-0 group-hover:w-24 bg-[#FAF6EF] transition-all duration-700 mb-4"></div>
                <p className="font-sans text-sm tracking-wide opacity-90">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Horizontal Scroll / Collections */}
      <section id="collections" className="bg-[#E1DCD2]/30 py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#C39B4C]/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-[1400px] mx-auto px-6 mb-12 flex justify-between items-end">
          <div>
            <span className="text-[#7C1E2D] font-bengali text-xl block mb-1">নতুন আগমন</span>
            <h3 className="font-serif text-4xl md:text-5xl text-[#2D1F16]">Latest From The Loom</h3>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="p-3 border border-[#2D1F16] rounded-full hover:bg-[#2D1F16] hover:text-[#FAF6EF] transition-all"><ArrowRight className="rotate-180 w-5 h-5"/></button>
            <button className="p-3 border border-[#2D1F16] rounded-full hover:bg-[#2D1F16] hover:text-[#FAF6EF] transition-all"><ArrowRight className="w-5 h-5"/></button>
          </div>
        </div>

        {/* Scroll Container */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-6 pb-12 hide-scrollbar snap-x"
        >
          {NEW_ARRIVALS.map((item) => (
            <div key={item.id} className="min-w-[280px] md:min-w-[350px] snap-start group cursor-pointer">
              <div className="relative h-[450px] mb-6 overflow-hidden bg-white">
                 <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#FAF6EF]/90 backdrop-blur text-[#2D1F16] px-3 py-1 text-[10px] uppercase tracking-wider font-medium">
                  {item.origin}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button onClick={() => setIsCartOpen(true)} className="w-full bg-[#FAF6EF] text-[#2D1F16] py-3 uppercase text-xs tracking-widest font-medium hover:bg-[#2D1F16] hover:text-[#FAF6EF] transition-colors font-serif">
                    Quick Add
                  </button>
                  {/* AI Feature Trigger */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsChatOpen(true);
                      // In a real app, this would pre-fill the chat input
                    }}
                    // Updated to font-serif
                    className="w-full mt-2 bg-[#2D1F16] text-[#FAF6EF] py-3 uppercase text-xs tracking-widest font-medium hover:bg-[#7C1E2D] transition-colors flex items-center justify-center gap-2 font-serif"
                  >
                    <Sparkles size={12} /> Style This
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-serif text-2xl text-[#2D1F16] group-hover:text-[#7C1E2D] transition-colors">{item.name}</h4>
                  <p className="text-sm text-[#2D1F16]/60 font-sans mt-1">{item.type}</p>
                </div>
                <span className="font-sans font-medium text-[#2D1F16]">₹{item.price}</span>
              </div>
            </div>
          ))}
          
          {/* View All Card */}
          <div className="min-w-[280px] md:min-w-[350px] snap-start flex items-center justify-center bg-[#2D1F16] text-[#FAF6EF] h-[450px] relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                <div className="w-64 h-64 border-4 border-[#C39B4C] rounded-full"></div>
             </div>
             <div className="text-center relative z-10">
               <h4 className="font-serif text-3xl mb-4">View Full<br/>Collection</h4>
               <Button variant="outline" className="border-[#FAF6EF] text-[#FAF6EF] hover:bg-[#FAF6EF] hover:text-[#2D1F16]">Explore</Button>
             </div>
          </div>
        </div>
      </section>

      <AlponaDivider />

      {/* Story Section */}
      <section id="story" className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
             <div className="aspect-[4/5] overflow-hidden">
               <img src={IMAGES.story} alt="Weaver" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-out" />
             </div>
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#FAF6EF] z-10 hidden lg:block flex items-end justify-end p-4">
                <span className="font-bengali text-[#7C1E2D] text-4xl opacity-20">গল্প</span>
             </div>
             <div className="absolute -top-10 -left-10 w-full h-full border border-[#2D1F16] -z-10 hidden lg:block"></div>
          </div>
          
          <div className="order-1 lg:order-2 lg:pl-12">
            <span className="text-[#7C1E2D] font-bengali text-xl block mb-4">বুননের গল্প</span>
            <h2 className="font-serif text-5xl md:text-6xl text-[#2D1F16] mb-8 leading-tight">
              Culture is not old. <br/> <span className="italic text-[#C39B4C]">It is living.</span>
            </h2>
            <div className="space-y-6 text-[#2D1F16]/80 font-sans leading-relaxed text-lg font-light">
              <p>
                Growing up in North Kolkata, the sound of tram bells and the smell of old books were my constant companions. 
                But what fascinated me most was the quiet elegance of my grandmother's saree — the way the cotton fell, the intricate Jamdani weave that told stories of a village I had never visited.
              </p>
              <p>
                <strong className="text-[#2D1F16] font-medium">BENGAL ROOTS</strong> is not just a clothing brand. It is a tribute to those weavers of Phulia, Dhaniakhali, and Begampur.
                It's a tribute to that nostalgia, and to the modern Bengali woman who carries her heritage with effortless grace.
              </p>
            </div>
            <div className="mt-10">
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" alt="Signature" className="h-12 opacity-60 mb-6" />
              <Button variant="text">Read Full Journal</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Footer */}
      <footer className="bg-[#2D1F16] text-[#E1DCD2] pt-24 pb-12">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-[#FAF6EF]/10 pb-16">
            <div className="md:col-span-4">
              <h2 className="font-serif text-4xl text-[#FAF6EF] mb-2">BENGAL ROOTS</h2>
              <span className="font-bengali text-lg text-[#C39B4C] mb-6 block">কলকাতা | শান্তিনিকেতন</span>
              <p className="font-sans text-[#E1DCD2]/60 mb-8 max-w-sm">
                Premium Bengali cultural fashion. Celebrating heritage through handloom and timeless design.
              </p>
              <div className="flex gap-4">
                <Instagram className="w-5 h-5 hover:text-[#C39B4C] cursor-pointer" />
              </div>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-serif text-xl text-[#FAF6EF] mb-6">Shop</h4>
              <ul className="space-y-3 font-sans text-sm text-[#E1DCD2]/70">
                <li className="hover:text-[#C39B4C] cursor-pointer">Sarees (শাড়ি)</li>
                <li className="hover:text-[#C39B4C] cursor-pointer">Kurtas (পাঞ্জাবি)</li>
                <li className="hover:text-[#C39B4C] cursor-pointer">Jewelry (গহনা)</li>
                <li className="hover:text-[#C39B4C] cursor-pointer">New Arrivals</li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="font-serif text-xl text-[#FAF6EF] mb-6">Company</h4>
              <ul className="space-y-3 font-sans text-sm text-[#E1DCD2]/70">
                <li className="hover:text-[#C39B4C] cursor-pointer">Our Story</li>
                <li className="hover:text-[#C39B4C] cursor-pointer">Artisans of Bengal</li>
                <li className="hover:text-[#C39B4C] cursor-pointer">Sustainability</li>
                <li className="hover:text-[#C39B4C] cursor-pointer">Contact</li>
              </ul>
            </div>

            <div className="md:col-span-4">
               <h4 className="font-serif text-xl text-[#FAF6EF] mb-6">Join the Family</h4>
               <p className="font-sans text-sm text-[#E1DCD2]/70 mb-4">Receive early access to Pujo Edits and stories from Bengal.</p>
               <div className="flex border-b border-[#E1DCD2]/30 pb-2">
                 <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-transparent border-none outline-none w-full text-[#FAF6EF] placeholder-[#E1DCD2]/30 font-sans"
                 />
                 <button className="uppercase text-xs tracking-widest hover:text-[#C39B4C] font-serif">Subscribe</button>
               </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#E1DCD2]/40 font-sans">
            <p>© 2024 Bengal Roots. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;