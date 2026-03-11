/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useAnimation, PanInfo } from 'motion/react';
import { 
  ShoppingBag, 
  X, 
  Plus, 
  Minus, 
  ChevronRight, 
  ChevronLeft,
  ChevronDown,
  Menu,
  ArrowRight,
  Sparkles,
  Instagram, 
  Facebook, 
  Globe,
  CheckCircle2,
  Package,
  Clock,
  MapPin,
  Phone,
  Star,
  MessageCircle,
  User as UserIcon,
  Settings,
  LogOut,
  LayoutDashboard,
  History,
  Trash2,
  Edit,
  PlusCircle,
  Image as ImageIcon,
  Search
} from 'lucide-react';
import { Product, CartItem, Language, Order, Review, User } from './types';
import ThreeDImageRing from './components/lightswind/3d-image-ring';
import { InfiniteMovingCards } from './components/ui/infinite-moving-cards';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from './components/lightswind/alert-dialog';

const formatDNR = (v: number) => `${v.toFixed(2)} DNR`;

// --- Components ---

const Navbar = ({ 
  lang, 
  setLang, 
  cartCount, 
  onOpenCart,
  onOpenAdmin,
  user,
  onOpenAuth,
  onOpenClientSpace,
  onLogout
}: { 
  lang: Language; 
  setLang: (l: Language) => void; 
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  user: User | null;
  onOpenAuth: () => void;
  onOpenClientSpace: () => void;
  onLogout: () => void;
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navigation = [
        {
            name: lang === 'fr' ? "Produits" : "Products",
            links: [
                { name: lang === 'fr' ? "Pâtisseries" : "Pastries", desc: lang === 'fr' ? "Nos délices individuels" : "Our individual delights", icon: Sparkles, href: "#products" },
                { name: lang === 'fr' ? "Gâteaux" : "Cakes", desc: lang === 'fr' ? "Pour vos grandes occasions" : "For your big occasions", icon: Star, href: "#products" },
                { name: lang === 'fr' ? "Traiteur" : "Catering", desc: lang === 'fr' ? "Événements et réceptions" : "Events and receptions", icon: Package, href: "#products" },
            ]
        },
        { name: lang === 'fr' ? "Galerie" : "Gallery", href: "#gallery" },
        { name: lang === 'fr' ? "Témoignages" : "Testimonials", href: "#testimonials" },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-4" : "py-8"}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`relative flex items-center justify-between p-2 rounded-[2rem] border transition-all duration-500 ${scrolled
                    ? "bg-white/80 backdrop-blur-xl border-stone-200 shadow-2xl"
                    : "bg-white/80 backdrop-blur-xl border-stone-200 shadow-none"
                    }`}>
                    
                    {/* Desktop Navigation (Left) */}
                    <div className="hidden lg:flex items-center gap-2 flex-1">
                        {navigation.map((item) => (
                            <div
                                key={item.name}
                                className="relative group"
                                onMouseEnter={() => setActiveMenu(item.name)}
                                onMouseLeave={() => setActiveMenu(null)}
                            >
                                {item.href ? (
                                    <a href={item.href} className="px-5 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-stone-100 transition-all flex items-center gap-2 h-10 text-stone-600 hover:text-stone-900">
                                        {item.name}
                                    </a>
                                ) : (
                                    <button className="px-5 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-stone-100 transition-all flex items-center gap-2 h-10 text-stone-600 hover:text-stone-900">
                                        {item.name}
                                        {item.links && <ChevronDown className={`w-3 h-3 transition-transform ${activeMenu === item.name ? "rotate-180" : ""}`} />}
                                    </button>
                                )}

                                {/* Mega Menu */}
                                <AnimatePresence>
                                    {item.links && activeMenu === item.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute top-full left-0 mt-4 w-[350px] p-4 bg-white border border-stone-200 shadow-2xl rounded-[2rem] overflow-hidden z-[60]"
                                        >
                                            <div className="grid gap-2">
                                                {item.links.map((link) => (
                                                    <a key={link.name} href={link.href} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-stone-50 transition-all">
                                                        <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-600 group-hover:bg-stone-900 group-hover:text-white transition-all">
                                                            <link.icon className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                            <h4 className="text-sm font-black tracking-tight text-stone-900">{link.name}</h4>
                                                            <p className="text-[10px] text-stone-400 italic">{link.desc}</p>
                                                        </div>
                                                    </a>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Logo (Center on Desktop, Left on Mobile) */}
                    <div 
                        className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex items-center gap-3 px-4 cursor-pointer z-10 flex-1 lg:flex-none"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <span className="text-lg sm:text-xl font-black tracking-tighter text-stone-900 whitespace-nowrap truncate">
                            LORIAM<span className="text-stone-400 font-light mx-1">•</span>Pâtisserie
                        </span>
                    </div>

                    {/* Actions (Right) */}
                    <div className="flex items-center gap-2 sm:gap-4 px-2 flex-none lg:flex-1 justify-end">
                        <button 
                            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
                            className="hidden sm:flex items-center gap-2 px-4 h-10 rounded-full border border-stone-200 text-[11px] font-black uppercase tracking-widest hover:bg-stone-50 transition-colors text-stone-600"
                        >
                            <Globe size={14} />
                            {lang.toUpperCase()}
                        </button>
                        
                        <button 
                            onClick={onOpenCart}
                            className="relative bg-stone-900 text-white text-[11px] font-black uppercase tracking-widest px-6 h-10 rounded-2xl flex items-center gap-3 hover:opacity-90 transition-all shadow-xl active:scale-[0.98]"
                        >
                            <ShoppingBag size={18} />
                            <span className="hidden sm:inline">{lang === 'fr' ? 'Panier' : 'Cart'}</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {user ? (
                          <div className="relative group">
                            <button 
                              onClick={user.role === 'admin' ? onOpenAdmin : onOpenClientSpace}
                              className="p-2 text-stone-700 hover:bg-stone-100 rounded-full transition-colors flex items-center gap-2"
                            >
                              <UserIcon size={20} />
                              <span className="hidden md:inline text-[10px] font-bold uppercase tracking-widest">{user.name}</span>
                            </button>
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-stone-100 shadow-xl rounded-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                              {user.role === 'admin' && (
                                <button onClick={onOpenAdmin} className="w-full text-left px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50 flex items-center gap-2">
                                  <LayoutDashboard size={14} /> Dashboard
                                </button>
                              )}
                              <button onClick={onOpenClientSpace} className="w-full text-left px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50 flex items-center gap-2">
                                <History size={14} /> {lang === 'fr' ? 'Mes Commandes' : 'My Orders'}
                              </button>
                              <button onClick={onLogout} className="w-full text-left px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2">
                                <LogOut size={14} /> {lang === 'fr' ? 'Déconnexion' : 'Logout'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button 
                            onClick={onOpenAuth}
                            className="p-2 text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
                          >
                            <UserIcon size={20} />
                          </button>
                        )}

                        {/* Mobile Toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden w-10 h-10 rounded-xl bg-stone-100 text-stone-900 flex items-center justify-center"
                        >
                            {isOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden container mx-auto px-4 mt-4"
                    >
                        <div className="bg-white border border-stone-200 rounded-[2.5rem] p-8 space-y-8 shadow-2xl overflow-hidden">
                            {navigation.map((item) => (
                                <div key={item.name} className="space-y-4">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">{item.name}</h3>
                                    {item.links ? (
                                        <div className="grid gap-4">
                                            {item.links.map((link) => (
                                                <a 
                                                    key={link.name} 
                                                    href={link.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="flex items-center gap-4 group"
                                                >
                                                    <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center text-stone-600">
                                                        <link.icon className="w-5 h-5" />
                                                    </div>
                                                    <span className="text-lg font-black tracking-tight text-stone-900">{link.name}</span>
                                                </a>
                                            ))}
                                        </div>
                                    ) : (
                                        <a 
                                            href={item.href} 
                                            onClick={() => setIsOpen(false)}
                                            className="text-lg font-black tracking-tight text-stone-900 block"
                                        >
                                            {item.name}
                                        </a>
                                    )}
                                </div>
                            ))}
                            <div className="pt-8 border-t border-stone-100 flex flex-col gap-4">
                                {user ? (
                                  <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-2xl">
                                      <UserIcon size={24} className="text-stone-900" />
                                      <div>
                                        <p className="text-sm font-bold text-stone-900">{user.name}</p>
                                        <p className="text-[10px] text-stone-400 uppercase tracking-widest">{user.role}</p>
                                      </div>
                                    </div>
                                    <button 
                                        onClick={() => { user.role === 'admin' ? onOpenAdmin() : onOpenClientSpace(); setIsOpen(false); }}
                                        className="w-full h-14 rounded-2xl bg-stone-100 font-black text-[10px] uppercase tracking-widest text-stone-900 flex items-center justify-center gap-2"
                                    >
                                        <LayoutDashboard size={16} />
                                        {user.role === 'admin' ? 'Dashboard' : (lang === 'fr' ? 'Mes Commandes' : 'My Orders')}
                                    </button>
                                    <button 
                                        onClick={() => { onLogout(); setIsOpen(false); }}
                                        className="w-full h-14 rounded-2xl bg-red-50 text-red-500 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3"
                                    >
                                        <LogOut size={16} />
                                        {lang === 'fr' ? 'Déconnexion' : 'Logout'}
                                    </button>
                                  </div>
                                ) : (
                                  <button 
                                      onClick={() => { onOpenAuth(); setIsOpen(false); }}
                                      className="w-full h-14 rounded-2xl bg-stone-900 text-white font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3"
                                  >
                                      <UserIcon size={18} />
                                      {lang === 'fr' ? 'Se connecter' : 'Login'}
                                  </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Hero = ({ lang, settings }: { lang: Language, settings: any }) => {
  const heroBg = settings.hero_bg || "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=2000";
  const heroVideo: string = settings.hero_video || "";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Hero"
          className="w-full h-full object-cover opacity-20"
          crossOrigin="anonymous"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=2000";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-50/50" />
      </div>

      <div className="relative z-10 text-center max-w-4xl px-4">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-stone-500 uppercase tracking-[0.3em] text-sm font-semibold mb-6"
        >
          {lang === 'fr' ? 'Artisanat & Élégance' : 'Craftsmanship & Elegance'}
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-tight mb-8"
        >
          {lang === 'fr' ? 'L\'art de la pâtisserie fine' : 'The art of fine pastry'}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/30 max-w-2xl md:max-w-3xl mx-auto group relative"
        >
          {heroVideo ? (
            <video 
              key={heroVideo}
              autoPlay 
              muted 
              loop 
              playsInline
              crossOrigin="anonymous"
              className="w-full h-full object-cover aspect-[3/4] sm:aspect-[2/3] md:aspect-video transition-transform duration-1000"
              onError={(e) => {
                const video = e.target as HTMLVideoElement;
                video.style.display = 'none';
              }}
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
          ) : (
            <img 
              src={heroBg} 
              alt="Hero Fallback"
              className="w-full h-full object-cover aspect-[3/4] sm:aspect-[2/3] md:aspect-video"
              crossOrigin="anonymous"
            />
          )}
          <div className="absolute inset-0 bg-stone-900/5 pointer-events-none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <a 
            href="#products"
            className="inline-flex items-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-stone-800 transition-all hover:gap-4"
          >
            {lang === 'fr' ? 'Découvrir nos créations' : 'Discover our creations'}
            <ChevronRight size={20} />
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-stone-400"
      >
        <div className="w-px h-12 bg-stone-300 mx-auto mb-2" />
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
      </motion.div>
    </section>
  );
};

const ProductCard = ({ 
  product, 
  lang, 
  onAddToCart,
  onViewDetails
}: { 
  product: Product; 
  lang: Language; 
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
  key?: React.Key;
}) => {
  return (
    <motion.article 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => onViewDetails(product)}
      className="group bg-white rounded-3xl overflow-hidden border border-stone-100 hover:shadow-2xl hover:shadow-stone-200/50 transition-all duration-500 cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={product.image_url} 
          alt={lang === 'fr' ? product.name_fr : product.name_en}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          crossOrigin="anonymous"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800";
          }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="absolute bottom-4 right-4 bg-white text-stone-900 p-3 rounded-2xl shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 hover:bg-stone-900 hover:text-white"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-serif font-bold text-stone-900">
            {lang === 'fr' ? product.name_fr : product.name_en}
          </h3>
          <span className="text-stone-900 font-bold">{formatDNR(product.price)}</span>
        </div>
        <p className="text-stone-500 text-sm line-clamp-2 mb-4">
          {lang === 'fr' ? product.description_fr : product.description_en}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 px-2 py-1 bg-stone-50 rounded-md">
              {product.category}
            </span>
          </div>
          {typeof product.reviews_count === 'number' && product.reviews_count > 0 && (
            <div className="flex items-center gap-1 text-amber-500">
              <Star size={12} fill="currentColor" />
              <span className="text-xs font-bold">
                {(product.avg_rating || 0).toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ProductDetailModal = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  lang,
  user
}: {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  lang: Language;
  user: User | null;
}) => {
  if (!product || !isOpen) return null;

  const [reviews, setReviews] = useState<any[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [reviewError, setReviewError] = useState<string>("");
  const fetchedKeyRef = useRef<string>("");

  useEffect(() => {
    setReviewError("");
    const key = `${product?.id ?? 'none'}-${isOpen ? 'open' : 'closed'}`;
    if (fetchedKeyRef.current === key) return;
    fetchedKeyRef.current = key;
    if (product?.id && isOpen) {
      setLoadingReviews(true);
      fetch(`/api/products/${product.id}/reviews`)
        .then(res => res.json())
        .then(data => setReviews(Array.isArray(data) ? data : []))
        .catch(() => setReviews([]))
        .finally(() => setLoadingReviews(false));
    }
  }, [product?.id, isOpen]);

  const myReview = user ? reviews.find((r: any) => r.user_name === user.name) : null;
  useEffect(() => {
    if (myReview) {
      setRating(myReview.rating);
      setComment(myReview.comment);
    } else {
      setRating(5);
      setComment("");
    }
  }, [myReview?.id]);

  const submitReview = async () => {
    if (!user) {
      setReviewError(lang === 'fr' ? "Veuillez vous connecter pour laisser un avis." : "Please log in to leave a review.");
      return;
    }
    setReviewError("");
    try {
      const endpoint = myReview ? `/api/reviews/${myReview.id}` : "/api/reviews";
      const method = myReview ? "PUT" : "POST";
      const body = myReview ? { rating, comment } : { product_id: product!.id, rating, comment };
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.error === "Purchase required") {
          setReviewError(lang === 'fr' ? "Vous devez avoir acheté ce produit pour laisser un avis." : "You must have purchased this product to review.");
        } else {
          setReviewError(data.error || (lang === 'fr' ? "Une erreur est survenue." : "An error occurred."));
        }
        return;
      }
      // Refresh reviews
      const listRes = await fetch(`/api/products/${product!.id}/reviews`);
      const list = await listRes.json();
      setReviews(Array.isArray(list) ? list : []);
    } catch (e) {
      setReviewError(lang === 'fr' ? "Impossible d'envoyer l'avis." : "Failed to submit review.");
    }
  };

  const deleteMyReview = async () => {
    if (!myReview) return;
    try {
      const res = await fetch(`/api/reviews/${myReview.id}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) return;
      const listRes = await fetch(`/api/products/${product!.id}/reviews`);
      const list = await listRes.json();
      setReviews(Array.isArray(list) ? list : []);
      setRating(5);
      setComment("");
    } catch {}
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-stone-900/60 backdrop-blur-md"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur hover:bg-white rounded-full shadow-lg">
            <X size={20} />
          </button>

          <div className="w-full md:w-1/2 h-64 md:h-auto relative">
            <img 
              src={product.image_url} 
              alt={lang === 'fr' ? product.name_fr : product.name_en}
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800";
              }}
            />
          </div>

          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto flex flex-col">
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">
                {product.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
                {lang === 'fr' ? product.name_fr : product.name_en}
              </h2>
              <div className="text-2xl font-serif font-bold text-stone-900 mb-6">
                {formatDNR(product.price)}
              </div>
              <p className="text-stone-600 leading-relaxed mb-8">
                {lang === 'fr' ? product.description_fr : product.description_en}
              </p>
              
              <button 
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-stone-800 transition-all"
              >
                <ShoppingBag size={20} />
                {lang === 'fr' ? 'Ajouter au panier' : 'Add to cart'}
              </button>
            </div>

            <div className="border-t border-stone-100 pt-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-bold text-xl text-stone-900">
                  {lang === 'fr' ? 'Avis Clients' : 'Customer Reviews'}
                </h3>
                {reviews && reviews.length > 0 && (
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={16} fill="currentColor" />
                    <span className="font-bold">
                      {(reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / reviews.length).toFixed(1)}
                    </span>
                    <span className="text-stone-400 text-sm font-normal ml-1">
                      ({reviews.length})
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {loadingReviews ? (
                  <div className="text-center py-8 text-stone-400 italic text-sm">
                    {lang === 'fr' ? 'Chargement des avis...' : 'Loading reviews...'}
                  </div>
                ) : reviews && reviews.length > 0 ? (
                  reviews.map((review: any) => (
                    <div key={review.id} className="bg-stone-50 p-6 rounded-2xl">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-bold text-stone-900 text-sm">{review.user_name}</div>
                          <div className="text-[10px] text-stone-400 uppercase tracking-wider">{review.date}</div>
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={10} 
                              fill={i < review.rating ? "currentColor" : "none"} 
                              className={i < review.rating ? "text-amber-500" : "text-stone-200"}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-stone-400 italic text-sm">
                    {lang === 'fr' ? 'Aucun avis pour le moment.' : 'No reviews yet.'}
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-stone-100 pt-6 space-y-4">
                <h4 className="font-serif font-bold text-lg text-stone-900">
                  {lang === 'fr' ? 'Votre Avis' : 'Your Review'}
                </h4>
                {reviewError && (
                  <p className="text-red-500 text-xs bg-red-50 p-2 rounded-xl">{reviewError}</p>
                )}
                <div className="flex items-center gap-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400">
                    {lang === 'fr' ? 'Note' : 'Rating'}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(n => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        className="p-1 rounded-md hover:bg-stone-100 transition-colors"
                        aria-label={`${n} ${lang === 'fr' ? 'étoiles' : 'stars'}`}
                      >
                        <Star 
                          size={16} 
                          fill={n <= rating ? "currentColor" : "none"} 
                          className={n <= rating ? "text-amber-500" : "text-stone-300"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea 
                  rows={3}
                  className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none resize-none"
                  placeholder={lang === 'fr' ? 'Votre commentaire...' : 'Your comment...'}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <div className="flex gap-3">
                  <button 
                    onClick={submitReview}
                    className="flex-1 bg-stone-900 text-white py-3 rounded-2xl font-bold hover:bg-stone-800 transition-all"
                  >
                    {myReview ? (lang === 'fr' ? 'Mettre à jour' : 'Update') : (lang === 'fr' ? 'Envoyer' : 'Submit')}
                  </button>
                  {myReview && (
                    <button 
                      onClick={deleteMyReview}
                      className="px-4 py-3 rounded-2xl font-bold bg-red-50 text-red-500 hover:bg-red-100 transition-all"
                    >
                      {lang === 'fr' ? 'Supprimer' : 'Delete'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onCheckout,
  lang 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  onUpdateQuantity: (id: number, delta: number) => void;
  onCheckout: () => void;
  lang: Language;
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-stone-100 flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold text-stone-900">
                {lang === 'fr' ? 'Votre Panier' : 'Your Cart'}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-stone-50 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4"
                  >
                    <ShoppingBag size={48} strokeWidth={1} />
                    <p>{lang === 'fr' ? 'Votre panier est vide' : 'Your cart is empty'}</p>
                  </motion.div>
                ) : (
                  <div className="space-y-6">
                    {items.map((item) => (
                      <motion.div 
                        key={item.id} 
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="flex gap-4"
                      >
                        <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm">
                          <img src={item.image_url} alt={item.name_fr} className="w-full h-full object-cover" crossOrigin="anonymous" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-serif font-bold text-stone-900">
                            {lang === 'fr' ? item.name_fr : item.name_en}
                          </h4>
                          <p className="text-stone-500 text-sm mb-2">{formatDNR(item.price)}</p>
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="p-1 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors active:scale-90"
                            >
                              <Minus size={14} />
                            </button>
                            <AnimatePresence mode="wait">
                              <motion.span 
                                key={item.quantity}
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                transition={{ duration: 0.15 }}
                                className="text-sm font-bold w-4 text-center inline-block"
                              >
                                {item.quantity}
                              </motion.span>
                            </AnimatePresence>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors active:scale-90"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-stone-100 bg-stone-50/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-stone-500 font-medium">Total</span>
                  <span className="text-2xl font-serif font-bold text-stone-900">{formatDNR(total)}</span>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
                >
                  {lang === 'fr' ? 'Passer la commande' : 'Checkout'}
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const OrderModal = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  lang 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSubmit: (data: any) => void;
  lang: Language;
}) => {
  const [formData, setFormData] = useState({
    customer_name: '',
    address: '',
    phone: ''
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-md"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-stone-50 rounded-full">
          <X size={20} />
        </button>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-stone-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Package className="text-stone-900" size={32} />
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            {lang === 'fr' ? 'Finaliser la commande' : 'Complete Order'}
          </h2>
          <p className="text-stone-500 text-sm mt-2">
            {lang === 'fr' ? 'Veuillez remplir vos informations de livraison' : 'Please fill in your delivery information'}
          </p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">
              {lang === 'fr' ? 'Nom Complet' : 'Full Name'}
            </label>
            <input 
              required
              type="text" 
              className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none"
              value={formData.customer_name}
              onChange={e => setFormData({...formData, customer_name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">
              {lang === 'fr' ? 'Adresse de Livraison' : 'Delivery Address'}
            </label>
            <textarea 
              required
              rows={3}
              className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none resize-none"
              value={formData.address}
              onChange={e => setFormData({...formData, address: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">
              {lang === 'fr' ? 'Numéro de Téléphone' : 'Phone Number'}
            </label>
            <input 
              required
              type="tel" 
              className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-stone-900 text-white py-5 rounded-2xl font-bold hover:bg-stone-800 transition-all mt-4"
          >
            {lang === 'fr' ? 'Confirmer la commande' : 'Confirm Order'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const AuthModal = ({ 
  isOpen, 
  onClose, 
  onSuccess,
  lang 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSuccess: (user: User) => void;
  lang: Language;
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        onSuccess(data);
        onClose();
      } else {
        setError(data.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Connection error');
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-stone-50 rounded-full"><X size={20} /></button>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-stone-100 rounded-3xl flex items-center justify-center mx-auto mb-4"><UserIcon className="text-stone-900" size={32} /></div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">{isLogin ? (lang === 'fr' ? 'Connexion' : 'Login') : (lang === 'fr' ? 'Inscription' : 'Register')}</h2>
        </div>
        {error && <p className="text-red-500 text-xs text-center mb-4 bg-red-50 p-2 rounded-xl">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Nom' : 'Name'}</label>
              <input required type="text" className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
          )}
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">Email</label>
            <input required type="email" className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Mot de passe' : 'Password'}</label>
            <input required type="password" title="password" className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-stone-900 text-white py-5 rounded-2xl font-bold hover:bg-stone-800 transition-all mt-4">
            {isLogin ? (lang === 'fr' ? 'Se connecter' : 'Login') : (lang === 'fr' ? 'S\'inscrire' : 'Register')}
          </button>
        </form>
        <p className="text-center text-stone-500 text-sm mt-6">
          {isLogin ? (lang === 'fr' ? 'Pas encore de compte ?' : 'Don\'t have an account?') : (lang === 'fr' ? 'Déjà un compte ?' : 'Already have an account?')}
          <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="ml-2 text-stone-900 font-bold hover:underline">{isLogin ? (lang === 'fr' ? 'S\'inscrire' : 'Register') : (lang === 'fr' ? 'Se connecter' : 'Login')}</button>
        </p>
      </motion.div>
    </div>
  );
};

const ClientSpace = ({ 
  isOpen, 
  onClose, 
  user,
  lang 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  user: User | null;
  lang: Language;
}) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);
  const [reviewForms, setReviewForms] = useState<Record<number, { rating: number; comment: string; reviewId?: number }>>({});
  const [reviewedOrderIds, setReviewedOrderIds] = useState<number[]>([]);
  const [clientAlert, setClientAlert] = useState<{
    open: boolean;
    title: string;
    description?: string;
    confirmLabel?: string;
    variant?: 'default' | 'destructive' | 'success';
  }>({ open: false, title: '', description: '', confirmLabel: 'OK', variant: 'default' });

  useEffect(() => {
    if (isOpen && user) {
      fetch('/api/user/orders')
        .then(res => res.json())
        .then(data => {
          setOrders(Array.isArray(data) ? data : []);
          setLoading(false);
        });
    }
  }, [isOpen, user]);

  useEffect(() => {
    const run = async () => {
      if (!user || orders.length === 0) return;
      const completed = orders.filter(o => o.status === 'completed');
      const result: number[] = [];
      for (const o of completed) {
        const items = JSON.parse(o.items) as any[];
        let hasReview = false;
        for (const it of items) {
          try {
            const res = await fetch(`/api/products/${it.id}/reviews`, { credentials: 'include' });
            const list = await res.json();
            const mine = Array.isArray(list) ? list.find((r: any) => r.user_name === user.name) : null;
            if (mine) {
              hasReview = true;
              break;
            }
          } catch {}
        }
        if (hasReview) result.push(o.id);
      }
      setReviewedOrderIds(result);
    };
    run();
  }, [orders, user]);

  if (!isOpen || !user) return null;

  const openOrderDetails = async (order: Order) => {
    setSelectedOrder(order);
    setIsOrderDetailsOpen(true);
    const items = JSON.parse(order.items) as any[];
    const initial: Record<number, { rating: number; comment: string; reviewId?: number }> = {};
    for (const it of items) {
      initial[it.id] = { rating: 5, comment: "" };
    }
    setReviewForms(initial);
    if (order.status === 'completed') {
      const idsToFetch = Array.from(new Set(items.map((it: any) => it.id)));
      for (const id of idsToFetch) {
        try {
          const res = await fetch(`/api/products/${id}/reviews`, { credentials: 'include' });
          const list = await res.json();
          const mine = Array.isArray(list) ? list.find((r: any) => r.user_name === user.name) : null;
          if (mine) {
            setReviewForms(prev => ({ 
              ...prev, 
              [id]: { rating: mine.rating, comment: mine.comment, reviewId: mine.id } 
            }));
          }
        } catch {}
      }
    }
  };

  const submitItemReview = async (productId: number) => {
    if (!selectedOrder || !user) return;
    const form = reviewForms[productId];
    if (!form) return;
    const endpoint = form.reviewId ? `/api/reviews/${form.reviewId}` : '/api/reviews';
    const method = form.reviewId ? 'PUT' : 'POST';
    const body = form.reviewId ? { rating: form.rating, comment: form.comment } : { product_id: productId, rating: form.rating, comment: form.comment };
    const res = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body)
    });
    if (res.ok) {
      const listRes = await fetch(`/api/products/${productId}/reviews`, { credentials: 'include' });
      const list = await listRes.json();
      const mine = Array.isArray(list) ? list.find((r: any) => r.user_name === user.name) : null;
      if (mine) {
        setReviewForms(prev => ({ ...prev, [productId]: { rating: mine.rating, comment: mine.comment, reviewId: mine.id } }));
      }
      setClientAlert({
        open: true,
        title: lang === 'fr' ? "Succès" : "Success",
        description: lang === 'fr' ? "Avis envoyé avec succès !" : "Review submitted successfully!",
        confirmLabel: 'OK',
        variant: 'success'
      });
    } else {
      const err = await res.json();
      console.error("Review submission failed:", err);
      setClientAlert({
        open: true,
        title: lang === 'fr' ? "Erreur" : "Error",
        description: (err.error || err.details || "Unknown error") as string,
        confirmLabel: 'OK',
        variant: 'destructive'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white w-full max-w-4xl h-[80vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col">
        <div className="p-8 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900">{lang === 'fr' ? 'Mon Espace' : 'My Space'}</h2>
            <p className="text-stone-500 text-sm">{lang === 'fr' ? `Bienvenue, ${user.name}` : `Welcome, ${user.name}`}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-stone-200 rounded-full transition-colors"><X size={24} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-8">
          <h3 className="text-lg font-serif font-bold text-stone-900 mb-6 flex items-center gap-2"><History size={20} /> {lang === 'fr' ? 'Historique des Commandes' : 'Order History'}</h3>
          {loading ? (
            <div className="flex items-center justify-center h-40"><div className="w-8 h-8 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin" /></div>
          ) : (
            <div className="space-y-4">
              {orders.length === 0 ? <p className="text-center text-stone-400 py-10">Aucune commande trouvée.</p> : orders.map(order => (
                <button key={order.id} onClick={() => openOrderDetails(order)} className="w-full text-left bg-stone-50 rounded-2xl p-6 border border-stone-100 flex justify-between items-center hover:bg-stone-100 transition-colors">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-stone-900 text-white px-2 py-0.5 rounded">#{order.id}</span>
                      <span className="text-xs text-stone-500">{new Date(order.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm font-medium text-stone-700">{JSON.parse(order.items).length} articles</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-stone-900">{formatDNR(order.total)}</div>
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500">{order.status}</span>
                      {reviewedOrderIds.includes(order.id) && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-700 border border-amber-200">
                          {lang === 'fr' ? 'Avis ajouté' : 'Review added'}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
      <AnimatePresence>
        {isOrderDetailsOpen && selectedOrder && (
          <div className="fixed inset-0 z-[115] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOrderDetailsOpen(false)} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-white w-full max-w-2xl rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-stone-100 flex justify-between items-center">
                <h4 className="text-xl font-serif font-bold text-stone-900">{lang === 'fr' ? 'Détails de la commande' : 'Order Details'}</h4>
                <button onClick={() => setIsOrderDetailsOpen(false)} className="p-2 hover:bg-stone-50 rounded-full"><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-stone-600">{new Date(selectedOrder.created_at).toLocaleString()}</div>
                  <div className="text-sm font-bold text-stone-900">{formatDNR(selectedOrder.total)}</div>
                </div>
                <div className="space-y-3">
                  {(JSON.parse(selectedOrder.items) as any[]).map((it) => (
                    <div key={it.id} className="bg-stone-50 rounded-xl p-4 border border-stone-100">
                      <div className="flex justify-between items-center">
                        <div className="font-bold text-stone-900">{lang === 'fr' ? it.name_fr : it.name_en}</div>
                        <div className="text-sm text-stone-600">{it.quantity} × {formatDNR(Number(it.price))}</div>
                      </div>
                      {selectedOrder.status === 'completed' && (
                        <div className="mt-4 space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400">{lang === 'fr' ? 'Note' : 'Rating'}</span>
                            <div className="flex items-center gap-1">
                              {[1,2,3,4,5].map(n => (
                                <button
                                  key={n}
                                  type="button"
                                  onClick={() => setReviewForms(prev => ({
                                    ...prev,
                                    [it.id]: { ...(prev[it.id] || { rating: 5, comment: "" }), rating: n }
                                  }))}
                                  className="p-1 rounded-md hover:bg-stone-100 transition-colors"
                                  aria-label={`${n} ${lang === 'fr' ? 'étoiles' : 'stars'}`}
                                >
                                  <Star 
                                    size={16} 
                                    fill={(reviewForms[it.id]?.rating ?? 5) >= n ? "currentColor" : "none"} 
                                    className={(reviewForms[it.id]?.rating ?? 5) >= n ? "text-amber-500" : "text-stone-300"}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                          <textarea
                            rows={3}
                            className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none focus:ring-2 focus:ring-stone-900"
                            placeholder={lang === 'fr' ? 'Votre commentaire...' : 'Your comment...'}
                            value={reviewForms[it.id]?.comment ?? ""}
                            onChange={(e) => setReviewForms(prev => ({ 
                              ...prev, 
                              [it.id]: { ...(prev[it.id] || { rating: 5, comment: "" }), comment: e.target.value } 
                            }))}
                          />
                          <div className="flex gap-2">
                            <button 
                              onClick={() => submitItemReview(it.id)}
                              className="px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors"
                            >
                              {reviewForms[it.id]?.reviewId ? (lang === 'fr' ? 'Mettre à jour' : 'Update') : (lang === 'fr' ? 'Envoyer' : 'Submit')}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {selectedOrder.status !== 'completed' && (
                  <div className="text-center text-stone-500 text-sm">
                    {lang === 'fr' ? 'Les avis sont disponibles une fois la commande complétée.' : 'Reviews are available when the order is completed.'}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AlertDialog open={clientAlert.open} onOpenChange={(o) => setClientAlert((prev) => ({ ...prev, open: o }))}>
        <AlertDialogContent className="sm:rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{clientAlert.title}</AlertDialogTitle>
            {clientAlert.description && <AlertDialogDescription>{clientAlert.description}</AlertDialogDescription>}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              className={
                clientAlert.variant === 'destructive'
                  ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                  : clientAlert.variant === 'success'
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-stone-900 text-white hover:bg-stone-800'
              }
            >
              {clientAlert.confirmLabel || 'OK'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

const AdminDashboard = ({ 
  isOpen, 
  onClose, 
  lang,
  user,
  onRefreshPublicData
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  lang: Language;
  user: User | null;
  onRefreshPublicData: () => void;
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'categories' | 'gallery' | 'testimonials' | 'reviews' | 'settings'>('orders');
  const [data, setData] = useState<any>({
    orders: [],
    products: [],
    categories: [],
    gallery: [],
    testimonials: [],
    reviews: [],
    settings: {}
  });
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formType, setFormType] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [adminAlert, setAdminAlert] = useState<{
    open: boolean;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'default' | 'destructive' | 'success';
    onConfirm?: (() => void) | null;
  }>({ open: false, title: '', description: '', confirmLabel: 'OK', cancelLabel: '', variant: 'default', onConfirm: null });

  const showAdminMessage = (title: string, description?: string, variant: 'default' | 'destructive' | 'success' = 'default') => {
    setAdminAlert({ open: true, title, description, confirmLabel: 'OK', cancelLabel: '', variant, onConfirm: null });
  };

  const showAdminConfirm = (
    title: string,
    description: string,
    onConfirm: () => void,
    confirmLabel?: string,
    cancelLabel?: string,
    variant: 'default' | 'destructive' | 'success' = 'destructive'
  ) => {
    setAdminAlert({
      open: true,
      title,
      description,
      confirmLabel: confirmLabel ?? (lang === 'fr' ? 'Supprimer' : 'Delete'),
      cancelLabel: cancelLabel ?? (lang === 'fr' ? 'Annuler' : 'Cancel'),
      variant,
      onConfirm,
    });
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const endpoints: any = {
        orders: '/api/admin/orders',
        products: '/api/products',
        categories: '/api/admin/categories',
        gallery: '/api/admin/gallery',
        testimonials: '/api/admin/testimonials',
        reviews: '/api/admin/reviews',
        settings: '/api/settings'
      };
      
      const res = await fetch(endpoints[activeTab], { credentials: 'include' });
      const result = await res.json();
      
      // If we are in products tab, we also need categories for the form
      if (activeTab === 'products') {
        const catRes = await fetch('/api/admin/categories', { credentials: 'include' });
        const catResult = await catRes.json();
        setData((prev: any) => ({ 
          ...prev, 
          products: Array.isArray(result) ? result : [], 
          categories: Array.isArray(catResult) ? catResult : [] 
        }));
      } else {
        setData((prev: any) => ({ 
          ...prev, 
          [activeTab]: Array.isArray(result) ? result : (activeTab === 'settings' ? result : []) 
        }));
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) fetchData();
  }, [isOpen, activeTab]);

  const handleFormSubmit = async (formData: any) => {
    const isUpdate = !!editingItem;
    const method = isUpdate ? 'PUT' : 'POST';
    const url = isUpdate 
      ? `/api/admin/${formType}/${editingItem.id}` 
      : `/api/admin/${formType}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include'
      });
      if (res.ok) {
        setIsFormOpen(false);
        setEditingItem(null);
        fetchData();
        onRefreshPublicData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const openForm = (type: string, item: any = null) => {
    setFormType(type);
    setEditingItem(item);
    setUploadedImageUrl(item?.image_url || '');
    setIsFormOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback?: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!user || user.role !== 'admin') {
      showAdminMessage(lang === 'fr' ? 'Session expirée' : 'Session expired', lang === 'fr' ? 'Veuillez vous reconnecter en tant qu\'administrateur.' : 'Please log in again as admin.', 'destructive');
      return;
    }

    // Client-side size limit check (200MB)
    const MAX_SIZE = 200 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      showAdminMessage(
        lang === 'fr' ? 'Fichier trop volumineux' : 'File too large',
        lang === 'fr'
          ? 'Max 200 Mo. Veuillez compresser votre vidéo ou choisir un fichier plus petit.'
          : 'Max 200 MB. Please compress your video or choose a smaller file.',
        'destructive'
      );
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      console.log('Uploading file...');
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      const data = await res.json();
      console.log('Upload response:', data);
      if (data.fileUrl || data.imageUrl) {
        const url = data.fileUrl || data.imageUrl;
        if (callback) {
          callback(url);
        } else {
          setUploadedImageUrl(url);
        }
      } else if (data.error) {
        console.error('Upload error from server:', data.error);
        if (data.error === 'Unauthorized' || data.error === 'Forbidden') {
          showAdminMessage(
            lang === 'fr' ? 'Session expirée ou accès refusé' : 'Session expired or access denied',
            lang === 'fr' ? 'Veuillez vous reconnecter.' : 'Please log in again.',
            'destructive'
          );
        } else {
          showAdminMessage(lang === 'fr' ? 'Erreur d\'upload' : 'Upload error', String(data.error), 'destructive');
        }
      }
    } catch (err) {
      console.error('Upload failed:', err);
      showAdminMessage(lang === 'fr' ? 'Erreur d\'upload' : 'Upload error', (err as Error).message, 'destructive');
    } finally {
      setUploading(false);
      // Reset input value to allow uploading the same file again
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const updateOrderStatus = async (id: number, status: string) => {
    await fetch(`/api/admin/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
      credentials: 'include'
    });
    fetchData();
    onRefreshPublicData();
  };

  const updateSetting = async (key: string, value: string) => {
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
      credentials: 'include'
    });
    fetchData();
  };

  const deleteItem = async (type: string, id: number) => {
    showAdminConfirm(
      lang === 'fr' ? 'Confirmer la suppression' : 'Confirm deletion',
      lang === 'fr' ? 'Cette action est irréversible.' : 'This action cannot be undone.',
      async () => {
        const url = type === 'products' ? `/api/admin/products/${id}` : `/api/admin/${type}/${id}`;
        await fetch(url, { method: 'DELETE', credentials: 'include' });
        fetchData();
        onRefreshPublicData();
      }
    );
  };

  const filteredOrders = useMemo(() => {
    if (!searchTerm) return data.orders;
    const lowerSearch = searchTerm.toLowerCase();
    return data.orders.filter((order: any) => 
      order.customer_name.toLowerCase().includes(lowerSearch) ||
      order.id.toString().includes(lowerSearch) ||
      order.status.toLowerCase().includes(lowerSearch)
    );
  }, [data.orders, searchTerm]);

  const filteredAdminProducts = useMemo(() => {
    if (!searchTerm) return data.products;
    const lowerSearch = searchTerm.toLowerCase();
    return data.products.filter((product: any) => 
      product.name_fr.toLowerCase().includes(lowerSearch) ||
      product.name_en.toLowerCase().includes(lowerSearch) ||
      product.category.toLowerCase().includes(lowerSearch)
    );
  }, [data.products, searchTerm]);

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return data.categories;
    const lowerSearch = searchTerm.toLowerCase();
    return data.categories.filter((cat: any) => 
      cat.name_fr.toLowerCase().includes(lowerSearch) ||
      cat.name_en.toLowerCase().includes(lowerSearch)
    );
  }, [data.categories, searchTerm]);

  const filteredGallery = useMemo(() => {
    if (!searchTerm) return data.gallery;
    const lowerSearch = searchTerm.toLowerCase();
    return data.gallery.filter((img: any) => 
      (img.title_fr && img.title_fr.toLowerCase().includes(lowerSearch)) ||
      (img.title_en && img.title_en.toLowerCase().includes(lowerSearch))
    );
  }, [data.gallery, searchTerm]);

  const filteredTestimonials = useMemo(() => {
    if (!searchTerm) return data.testimonials;
    const lowerSearch = searchTerm.toLowerCase();
    return data.testimonials.filter((t: any) => 
      t.user_name.toLowerCase().includes(lowerSearch) ||
      t.comment_fr.toLowerCase().includes(lowerSearch) ||
      t.comment_en.toLowerCase().includes(lowerSearch)
    );
  }, [data.testimonials, searchTerm]);

  const filteredReviews = useMemo(() => {
    if (!searchTerm) return data.reviews;
    const lowerSearch = searchTerm.toLowerCase();
    return data.reviews.filter((r: any) => 
      r.user_name.toLowerCase().includes(lowerSearch) ||
      r.comment.toLowerCase().includes(lowerSearch)
    );
  }, [data.reviews, searchTerm]);

  if (!isOpen) return null;

  const tabs = [
    { id: 'orders', label: lang === 'fr' ? 'Commandes' : 'Orders' },
    { id: 'products', label: lang === 'fr' ? 'Produits' : 'Products' },
    { id: 'categories', label: lang === 'fr' ? 'Catégories' : 'Categories' },
    { id: 'gallery', label: lang === 'fr' ? 'Galerie' : 'Gallery' },
    { id: 'testimonials', label: lang === 'fr' ? 'Témoignages' : 'Testimonials' },
    { id: 'reviews', label: lang === 'fr' ? 'Avis' : 'Reviews' },
    { id: 'settings', label: lang === 'fr' ? 'Réglages' : 'Settings' },
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white w-full max-w-6xl h-[85vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col">
        <div className="p-8 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
          <div className="flex items-center gap-6 overflow-x-auto pb-2 scrollbar-hide">
            <h2 className="text-2xl font-serif font-bold text-stone-900">Admin</h2>
            <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl whitespace-nowrap">
              {tabs.map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setSearchTerm('');
                  }}
                  className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-stone-200 rounded-full transition-colors flex-shrink-0"><X size={24} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {loading ? (
            <div className="flex items-center justify-center h-full"><div className="w-8 h-8 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin" /></div>
          ) : (
            <div className="space-y-6">
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      placeholder={lang === 'fr' ? "Rechercher par nom, ID ou statut..." : "Search by name, ID or status..."}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  {Array.isArray(filteredOrders) && filteredOrders.map((order: any) => (
                    <div key={order.id} className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-bold text-stone-900">{order.customer_name}</p>
                          <p className="text-xs text-stone-500">{order.phone} • {new Date(order.created_at).toLocaleString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <select 
                            value={order.status} 
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className="bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-bold outline-none"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button onClick={() => deleteItem('orders', order.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </div>
                      <div className="text-sm text-stone-600 bg-white p-4 rounded-xl border border-stone-100">
                        {JSON.parse(order.items).map((item: any, i: number) => (
                          <div key={i} className="flex justify-between">
                            <span>{item.quantity}x {lang === 'fr' ? item.name_fr : item.name_en}</span>
                            <span>{formatDNR(item.price * item.quantity)}</span>
                          </div>
                        ))}
                        <div className="mt-2 pt-2 border-t border-stone-50 flex justify-between font-bold text-stone-900">
                          <span>Total</span>
                          <span>{formatDNR(order.total)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'products' && (
                <div className="space-y-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      placeholder={lang === 'fr' ? "Rechercher un produit..." : "Search for a product..."}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.isArray(filteredAdminProducts) && filteredAdminProducts.map((product: any) => (
                      <div key={product.id} className="bg-stone-50 rounded-2xl p-4 border border-stone-100 group relative">
                        <img 
                          src={product.image_url} 
                          alt="" 
                          className="w-full h-32 object-cover rounded-xl mb-3" 
                          crossOrigin="anonymous"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800";
                          }}
                        />
                        <h4 className="font-bold text-stone-900 text-sm">{lang === 'fr' ? product.name_fr : product.name_en}</h4>
                        <p className="text-xs text-stone-500 mb-2">{formatDNR(product.price)} • {product.category}</p>
                        <div className="flex gap-2">
                          <button onClick={() => openForm('products', product)} className="p-2 bg-white rounded-lg border border-stone-100 hover:bg-stone-900 hover:text-white transition-all"><Edit size={14} /></button>
                          <button onClick={() => deleteItem('products', product.id)} className="p-2 bg-white rounded-lg border border-stone-100 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={14} /></button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => openForm('products')} className="border-2 border-dashed border-stone-200 rounded-2xl flex flex-col items-center justify-center p-8 text-stone-400 hover:border-stone-900 hover:text-stone-900 transition-all">
                      <PlusCircle size={32} className="mb-2" />
                      <span className="text-xs font-bold uppercase tracking-widest">Ajouter un produit</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'categories' && (
                <div className="space-y-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      placeholder={lang === 'fr' ? "Rechercher une catégorie..." : "Search for a category..."}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.isArray(filteredCategories) && filteredCategories.map((cat: any) => (
                      <div key={cat.id} className="bg-stone-50 rounded-2xl p-6 border border-stone-100 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-stone-900">{cat.name_fr}</p>
                          <p className="text-xs text-stone-500">{cat.name_en}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openForm('categories', cat)} className="p-2 hover:bg-stone-200 rounded-lg transition-colors text-stone-600"><Edit size={14} /></button>
                          <button onClick={() => deleteItem('categories', cat.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-500"><Trash2 size={14} /></button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => openForm('categories')} className="border-2 border-dashed border-stone-200 rounded-2xl flex flex-col items-center justify-center p-6 text-stone-400 hover:border-stone-900 hover:text-stone-900 transition-all">
                      <PlusCircle size={24} className="mb-1" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Ajouter une catégorie</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      placeholder={lang === 'fr' ? "Rechercher dans la galerie..." : "Search in gallery..."}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {Array.isArray(filteredGallery) && filteredGallery.map((img: any) => (
                      <div key={img.id} className="relative group rounded-2xl overflow-hidden aspect-square">
                        <img 
                          src={img.image_url} 
                          alt="" 
                          className="w-full h-full object-cover" 
                          crossOrigin="anonymous"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800";
                          }}
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                          <button onClick={() => deleteItem('gallery', img.id)} className="p-3 bg-red-500 text-white rounded-full"><Trash2 size={20} /></button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => openForm('gallery')} className="border-2 border-dashed border-stone-200 rounded-2xl flex items-center justify-center aspect-square text-stone-400 hover:border-stone-900 hover:text-stone-900 transition-all">
                      <PlusCircle size={32} />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'testimonials' && (
                <div className="space-y-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      placeholder={lang === 'fr' ? "Rechercher un témoignage..." : "Search for a testimonial..."}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {Array.isArray(filteredTestimonials) && filteredTestimonials.map((t: any) => (
                      <div key={t.id} className="bg-stone-50 rounded-2xl p-6 border border-stone-100 flex justify-between items-start">
                        <div>
                          <p className="font-bold text-stone-900">{t.user_name}</p>
                          <div className="flex text-amber-400 mb-2">
                            {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                          </div>
                          <p className="text-sm text-stone-600 italic">"{t.comment_fr}"</p>
                        </div>
                        <button onClick={() => deleteItem('testimonials', t.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                      </div>
                    ))}
                    <button onClick={() => openForm('testimonials')} className="w-full border-2 border-dashed border-stone-200 rounded-2xl p-6 flex items-center justify-center gap-2 text-stone-400 hover:border-stone-900 hover:text-stone-900 transition-all">
                      <PlusCircle size={20} />
                      <span className="text-xs font-bold uppercase tracking-widest">Ajouter un témoignage</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input 
                      type="text" 
                      placeholder={lang === 'fr' ? "Rechercher un avis..." : "Search for a review..."}
                      className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="space-y-4">
                    {Array.isArray(filteredReviews) && filteredReviews.map((r: any) => (
                      <div key={r.id} className="bg-stone-50 rounded-2xl p-6 border border-stone-100 flex justify-between items-start">
                        <div>
                          <div className="flex justify-between mb-2">
                            <p className="font-bold text-stone-900">{r.user_name}</p>
                            <span className="text-xs text-stone-400">{r.date}</span>
                          </div>
                          <div className="flex text-amber-400 mb-2">
                            {[...Array(r.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                          </div>
                          <p className="text-sm text-stone-600">{r.comment}</p>
                        </div>
                        <button onClick={() => deleteItem('reviews', r.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="max-w-2xl space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400">Section Hero</h3>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">Image de fond (Hero)</label>
                      <div className="flex gap-4">
                        <input 
                          type="text" 
                          className="flex-1 px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none"
                          value={data.settings.hero_bg || ''}
                          onChange={(e) => updateSetting('hero_bg', e.target.value)}
                          placeholder="URL de l'image"
                        />
                        <label className="p-4 bg-stone-100 rounded-2xl cursor-pointer hover:bg-stone-200 transition-colors">
                          <ImageIcon size={24} className="text-stone-600" />
                          <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, (url) => updateSetting('hero_bg', url))} />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">Vidéo (Hero)</label>
                      <div className="flex gap-4">
                        <input 
                          type="text" 
                          className="flex-1 px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none"
                          value={data.settings.hero_video || ''}
                          onChange={(e) => updateSetting('hero_video', e.target.value)}
                          placeholder="URL de la vidéo (mp4)"
                        />
                        <label className="p-4 bg-stone-100 rounded-2xl cursor-pointer hover:bg-stone-200 transition-colors">
                          <PlusCircle size={24} className="text-stone-600" />
                          <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileUpload(e, (url) => updateSetting('hero_video', url))} />
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400">Réseaux Sociaux</h3>
                    {['instagram', 'facebook'].map(key => (
                      <div key={key}>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{key}</label>
                        <input 
                          type="text" 
                          className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none"
                          value={data.settings[key] || ''}
                          onChange={(e) => updateSetting(key, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-stone-400">Localisation & Contact</h3>
                    {[
                      { key: 'location', label: 'Adresse' },
                      { key: 'phone', label: 'Téléphone' },
                      { key: 'find_us_link', label: 'Lien "Nous trouver" (Google Maps)' }
                    ].map(({ key, label }) => (
                      <div key={key}>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{label}</label>
                        <input 
                          type="text" 
                          className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-900 transition-all outline-none"
                          value={data.settings[key] || ''}
                          onChange={(e) => updateSetting(key, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
      <AlertDialog open={adminAlert.open} onOpenChange={(o) => setAdminAlert((prev) => ({ ...prev, open: o }))}>
        <AlertDialogContent className="sm:rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{adminAlert.title}</AlertDialogTitle>
            {adminAlert.description && <AlertDialogDescription>{adminAlert.description}</AlertDialogDescription>}
          </AlertDialogHeader>
          <AlertDialogFooter>
            {adminAlert.cancelLabel ? (
              <AlertDialogCancel>{adminAlert.cancelLabel}</AlertDialogCancel>
            ) : null}
            <AlertDialogAction
              className={
                adminAlert.variant === 'destructive'
                  ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                  : adminAlert.variant === 'success'
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-stone-900 text-white hover:bg-stone-800'
              }
              onClick={async () => {
                if (adminAlert.onConfirm) {
                  await adminAlert.onConfirm();
                }
                setAdminAlert((prev) => ({ ...prev, open: false }));
              }}
            >
              {adminAlert.confirmLabel || (lang === 'fr' ? 'OK' : 'OK')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsFormOpen(false)} className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
              <button onClick={() => setIsFormOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-stone-50 rounded-full"><X size={20} /></button>
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-6">
                {editingItem ? 'Modifier' : 'Ajouter'} {formType}
              </h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const values = Object.fromEntries(formData.entries());
                if (uploadedImageUrl) {
                  values.image_url = uploadedImageUrl;
                }
                handleFormSubmit(values);
              }} className="space-y-4">
                {formType === 'products' && (
                  <>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Nom (FR)' : 'Name (FR)'}</label>
                      <input name="name_fr" defaultValue={editingItem?.name_fr} placeholder={lang === 'fr' ? "Nom (FR)" : "Name (FR)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Nom (EN)' : 'Name (EN)'}</label>
                      <input name="name_en" defaultValue={editingItem?.name_en} placeholder={lang === 'fr' ? "Nom (EN)" : "Name (EN)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Description (FR)' : 'Description (FR)'}</label>
                      <textarea name="description_fr" defaultValue={editingItem?.description_fr} placeholder={lang === 'fr' ? "Description (FR)" : "Description (FR)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Description (EN)' : 'Description (EN)'}</label>
                      <textarea name="description_en" defaultValue={editingItem?.description_en} placeholder={lang === 'fr' ? "Description (EN)" : "Description (EN)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Prix' : 'Price'}</label>
                      <input name="price" type="number" step="0.01" defaultValue={editingItem?.price} placeholder={lang === 'fr' ? "Prix" : "Price"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Catégorie' : 'Category'}</label>
                      <select name="category" defaultValue={editingItem?.category || (data.categories[0]?.name_en.toLowerCase() || 'pastry')} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none">
                        {data.categories.map((cat: any) => (
                          <option key={cat.id} value={cat.name_en.toLowerCase()}>
                            {lang === 'fr' ? cat.name_fr : cat.name_en}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 ml-1">{lang === 'fr' ? 'Image du produit' : 'Product Image'}</label>
                      <div className="flex items-center gap-4">
                        {uploadedImageUrl && (
                          <img src={uploadedImageUrl} alt="Preview" className="w-16 h-16 object-cover rounded-xl border border-stone-100" crossOrigin="anonymous" />
                        )}
                        <label className="flex-1 flex flex-col items-center justify-center px-4 py-6 bg-stone-50 border-2 border-dashed border-stone-200 rounded-2xl cursor-pointer hover:border-stone-900 transition-all">
                          <PlusCircle size={20} className="text-stone-400 mb-1" />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                            {uploading ? (lang === 'fr' ? 'Téléchargement...' : 'Uploading...') : (lang === 'fr' ? 'Choisir une image' : 'Choose an image')}
                          </span>
                          <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                        </label>
                      </div>
                      <input type="hidden" name="image_url" value={uploadedImageUrl} />
                    </div>
                  </>
                )}
                {formType === 'categories' && (
                  <>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Nom (FR)' : 'Name (FR)'}</label>
                      <input name="name_fr" defaultValue={editingItem?.name_fr} placeholder={lang === 'fr' ? "Nom (FR)" : "Name (FR)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Nom (EN)' : 'Name (EN)'}</label>
                      <input name="name_en" defaultValue={editingItem?.name_en} placeholder={lang === 'fr' ? "Nom (EN)" : "Name (EN)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                  </>
                )}
                {formType === 'gallery' && (
                  <>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 ml-1">{lang === 'fr' ? 'Image de la galerie' : 'Gallery Image'}</label>
                      <div className="flex items-center gap-4">
                        {uploadedImageUrl && (
                          <img src={uploadedImageUrl} alt="Preview" className="w-16 h-16 object-cover rounded-xl border border-stone-100" crossOrigin="anonymous" />
                        )}
                        <label className="flex-1 flex flex-col items-center justify-center px-4 py-6 bg-stone-50 border-2 border-dashed border-stone-200 rounded-2xl cursor-pointer hover:border-stone-900 transition-all">
                          <PlusCircle size={20} className="text-stone-400 mb-1" />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                            {uploading ? (lang === 'fr' ? 'Téléchargement...' : 'Uploading...') : (lang === 'fr' ? 'Choisir une image' : 'Choose an image')}
                          </span>
                          <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                        </label>
                      </div>
                      <input type="hidden" name="image_url" value={uploadedImageUrl} />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Titre (FR)' : 'Title (FR)'}</label>
                      <input name="title_fr" defaultValue={editingItem?.title_fr} placeholder={lang === 'fr' ? "Titre (FR)" : "Title (FR)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Titre (EN)' : 'Title (EN)'}</label>
                      <input name="title_en" defaultValue={editingItem?.title_en} placeholder={lang === 'fr' ? "Titre (EN)" : "Title (EN)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" />
                    </div>
                  </>
                )}
                {formType === 'testimonials' && (
                  <>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Nom Utilisateur' : 'User Name'}</label>
                      <input name="user_name" defaultValue={editingItem?.user_name} placeholder={lang === 'fr' ? "Nom Utilisateur" : "User Name"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Commentaire (FR)' : 'Comment (FR)'}</label>
                      <textarea name="comment_fr" defaultValue={editingItem?.comment_fr} placeholder={lang === 'fr' ? "Commentaire (FR)" : "Comment (FR)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Commentaire (EN)' : 'Comment (EN)'}</label>
                      <textarea name="comment_en" defaultValue={editingItem?.comment_en} placeholder={lang === 'fr' ? "Commentaire (EN)" : "Comment (EN)"} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-stone-400 mb-1.5 ml-1">{lang === 'fr' ? 'Note (1-5)' : 'Rating (1-5)'}</label>
                      <input name="rating" type="number" min="1" max="5" defaultValue={editingItem?.rating || 5} className="w-full px-4 py-3 bg-stone-50 rounded-xl outline-none" required />
                    </div>
                  </>
                )}
                <button type="submit" className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold hover:bg-stone-800 transition-all">
                  Enregistrer
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Testimonials = ({ lang }: { lang: Language }) => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch('/api/testimonials');
        const data = await res.json();
        if (data && data.length > 0) {
          setTestimonials(data.map((t: any) => ({
            quote: lang === 'fr' ? t.comment_fr : t.comment_en,
            name: t.user_name,
            title: lang === 'fr' ? "Client" : "Customer",
          })));
        } else {
          // Fallback to default if empty
          setTestimonials([
            {
              quote: lang === 'fr' 
                ? "Une expérience gustative inoubliable. Le gâteau de mariage était non seulement magnifique mais délicieux."
                : "An unforgettable taste experience. The wedding cake was not only beautiful but delicious.",
              name: "Marie L.",
              title: lang === 'fr' ? "Mariée" : "Bride",
            },
            {
              quote: lang === 'fr'
                ? "Les meilleurs croissants de la ville. Toujours frais et croustillants. Je recommande vivement !"
                : "The best croissants in town. Always fresh and crispy. Highly recommended!",
              name: "John D.",
              title: lang === 'fr' ? "Client Fidèle" : "Regular Customer",
            }
          ]);
        }
      } catch (err) {
        console.error('Failed to fetch testimonials', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, [lang]);

  if (loading) return null;

  return (
    <section id="testimonials" className="py-32 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            {lang === 'fr' ? 'Ce que disent nos clients' : 'What our customers say'}
          </h2>
          <div className="w-20 h-1 bg-stone-900 mx-auto" />
        </div>
      </div>

      <div className="flex flex-col antialiased items-center justify-center relative overflow-hidden">
        <InfiniteMovingCards
          items={testimonials}
          direction="right"
          speed="slow"
        />
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const constraintsRef = useRef(null);
  const controls = useAnimation();
  const isDragging = useRef(false);
  const currentZone = useRef<'top-left' | 'top-right' | 'bottom-center'>('bottom-center');

  const [isDraggingState, setIsDraggingState] = useState(false);
  const [lang, setLang] = useState<Language>('fr');

  const snapToZone = useRef((zone: 'top-left' | 'top-right' | 'bottom-center') => {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const isMobile = screenWidth < 768;
    
    const initialX = 32;
    const initialY = screenHeight / 2;

    let targetX = 0;
    let targetY = 0;

    if (zone === 'top-left') {
      targetX = (isMobile ? 40 : 60) - initialX - 24;
      targetY = (isMobile ? 100 : 120) - initialY - 24;
    } else if (zone === 'top-right') {
      targetX = screenWidth - (isMobile ? 40 : 60) - initialX - 24;
      targetY = (isMobile ? 100 : 120) - initialY - 24;
    } else {
      targetX = screenWidth / 2 - initialX - 24;
      targetY = screenHeight - (isMobile ? 80 : 100) - initialY - 24;
    }

    controls.start({
      x: targetX,
      y: targetY,
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', damping: 25, stiffness: 200 }
    });
  });

  useEffect(() => {
    snapToZone.current(currentZone.current);

    const handleResize = () => {
      snapToZone.current(currentZone.current);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [controls]);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isClientSpaceOpen, setIsClientSpaceOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const [showSuccess, setShowSuccess] = useState(false);
  const [settings, setSettings] = useState<any>({});
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  const refreshPublicData = () => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        }
      });

    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setCategories(data);
      });

    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data));

    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setGalleryImages(
            data
              .map((item: any) => item.image_url)
              .filter((u: any) => typeof u === 'string' && u.length > 0)
              .map((u: string) => u.startsWith('http') ? u : `${window.location.origin}${u.startsWith('/') ? '' : '/'}${u}`)
          );
        }
      });
  };

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (data && data.id) {
          setUser(data);
        } else {
          setUser(null);
        }
      })
      .catch(() => {
        setUser(null);
      });
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    setUser(null);
    setIsAdminOpen(false);
    setIsClientSpaceOpen(false);
  };

  useEffect(() => {
    refreshPublicData();
  }, [lang, isAdminOpen]);

  useEffect(() => {
    console.log('Current gallery images:', galleryImages);
  }, [galleryImages]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(p => p.category === activeCategory);
  }, [products, activeCategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleOrderSubmit = async (formData: any) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderData = {
      ...formData,
      items: cart,
      total,
      user_id: user?.id
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      
      if (res.ok) {
        setCart([]);
        setIsOrderModalOpen(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (err) {
      console.error('Order failed', err);
    }
  };

  return (
    <>
      {/* Fixed constraints container for the floating button to ensure it stays within viewport */}
      <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-0" />

      <motion.div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-stone-900 selection:text-white">
        <Navbar 
          lang={lang} 
          setLang={setLang} 
          cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
          user={user}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenClientSpace={() => setIsClientSpaceOpen(true)}
          onLogout={handleLogout}
        />

        <Hero lang={lang} settings={settings} />

      {/* Products Section */}
      <section id="products" className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              {lang === 'fr' ? 'Nos Délices Artisanaux' : 'Our Artisanal Delights'}
            </h2>
            <p className="text-stone-500">
              {lang === 'fr' 
                ? 'Chaque création est une pièce unique, confectionnée avec passion et les meilleurs ingrédients.' 
                : 'Each creation is a unique piece, crafted with passion and the finest ingredients.'}
            </p>
          </div>
          
          <div className="flex gap-2 p-1.5 bg-white rounded-2xl border border-stone-100 shadow-sm overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === 'all' 
                  ? 'bg-stone-900 text-white shadow-lg shadow-stone-200' 
                  : 'text-stone-400 hover:text-stone-900'
              }`}
            >
              {lang === 'fr' ? 'Tout' : 'All'}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.name_en.toLowerCase())}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat.name_en.toLowerCase()
                    ? 'bg-stone-900 text-white shadow-lg shadow-stone-200' 
                    : 'text-stone-400 hover:text-stone-900'
                }`}
              >
                {lang === 'fr' ? cat.name_fr : cat.name_en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {paginatedProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                lang={lang} 
                onAddToCart={addToCart} 
                onViewDetails={(p) => {
                  setSelectedProduct(p);
                  setIsProductModalOpen(true);
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-16">
            <button
              onClick={() => {
                setCurrentPage(prev => Math.max(prev - 1, 1));
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className={`p-3 rounded-xl border border-stone-200 transition-all ${
                currentPage === 1 
                  ? 'text-stone-300 cursor-not-allowed' 
                  : 'text-stone-900 hover:bg-stone-100 hover:border-stone-900'
              }`}
              aria-label={lang === 'fr' ? "Page précédente" : "Previous page"}
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-lg text-stone-900">
                {currentPage}
              </span>
              <span className="text-stone-400 text-sm">/</span>
              <span className="font-serif text-lg text-stone-500">
                {totalPages}
              </span>
            </div>

            <button
              onClick={() => {
                setCurrentPage(prev => Math.min(prev + 1, totalPages));
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className={`p-3 rounded-xl border border-stone-200 transition-all ${
                currentPage === totalPages
                  ? 'text-stone-300 cursor-not-allowed' 
                  : 'text-stone-900 hover:bg-stone-100 hover:border-stone-900'
              }`}
              aria-label={lang === 'fr' ? "Page suivante" : "Next page"}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-40 bg-stone-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-0">
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8 text-white">
              {lang === 'fr' ? 'Galerie Immersive' : 'Immersive Gallery'}
            </h2>
            <div className="w-24 h-1 bg-stone-500 mx-auto" />
            <p className="mt-8 text-stone-400 max-w-2xl mx-auto text-lg">
              {lang === 'fr' 
                ? 'Faites glisser pour explorer nos créations sous tous les angles.' 
                : 'Drag to explore our creations from all angles.'}
            </p>
          </div>

          <div className="min-h-[80vh] relative flex flex-col items-center justify-center">
            {galleryImages.length > 0 && (
                <div className="scale-90 md:scale-100">
                  <ThreeDImageRing 
                    images={galleryImages}
                    width={400}
                    imageDistance={550}
                    perspective={2000}
                    initialRotation={0}
                    imageClassName="rounded-2xl border-4 border-stone-800 shadow-2xl"
                  />
                </div>
            )}
          </div>
        </div>
      </section>

      <Testimonials lang={lang} />

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="text-2xl font-serif font-bold tracking-tighter text-white mb-6">
                LORIAM<span className="text-stone-600 font-light mx-1">•</span>Pâtisserie
              </div>
              <p className="max-w-sm text-stone-500 leading-relaxed">
                {lang === 'fr' 
                  ? 'L\'excellence de la pâtisserie française traditionnelle revisitée avec une touche de modernité.' 
                  : 'The excellence of traditional French pastry revisited with a touch of modernity.'}
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li>{settings.location || "12 Rue de la Pâtisserie, Paris"}</li>
                <li>{settings.phone || "+33 1 23 45 67 89"}</li>
                <li>contact@loriam.fr</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Suivez-nous</h4>
              <div className="flex gap-4">
                <a href={settings.instagram || "#"} target="_blank" rel="noopener noreferrer" className="p-3 bg-stone-800 rounded-2xl hover:bg-stone-700 transition-colors text-white">
                  <Instagram size={20} />
                </a>
                <a href={settings.facebook || "#"} target="_blank" rel="noopener noreferrer" className="p-3 bg-stone-800 rounded-2xl hover:bg-stone-700 transition-colors text-white">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>
        
        </div>
      </footer>

      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-emerald-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold"
          >
            <CheckCircle2 size={24} />
            {lang === 'fr' ? 'Commande confirmée avec succès !' : 'Order confirmed successfully!'}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals & Sidebars */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsOrderModalOpen(true);
        }}
        lang={lang}
      />

      <OrderModal 
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)}
        onSubmit={handleOrderSubmit}
        lang={lang}
      />

      <AdminDashboard 
           isOpen={isAdminOpen} 
           onClose={() => setIsAdminOpen(false)} 
           lang={lang} 
           user={user}
           onRefreshPublicData={refreshPublicData}
         />

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={setUser}
        lang={lang}
      />

      <ClientSpace 
        isOpen={isClientSpaceOpen}
        onClose={() => setIsClientSpaceOpen(false)}
        user={user}
        lang={lang}
      />

      <ProductDetailModal 
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onAddToCart={addToCart}
        lang={lang}
        user={user}
      />
    </motion.div>

    {/* Floating Location Button - Outside main container with fixed constraints */}
    <motion.div 
      drag
      dragMomentum={false}
      animate={controls}
      initial={{ opacity: 1, scale: 1 }}
      onDragStart={() => {
        isDragging.current = true;
        setIsDraggingState(true);
      }}
      onDragEnd={(_e, info: PanInfo) => {
        setIsDraggingState(false);
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const isMobile = screenWidth < 768;
        const x = info.point.x;
        const y = info.point.y;

        // Define snap points (screen coordinates)
        const points: { id: 'top-left' | 'top-right' | 'bottom-center', x: number, y: number }[] = [
          { id: 'top-left', x: isMobile ? 40 : 60, y: isMobile ? 100 : 120 },
          { id: 'top-right', x: screenWidth - (isMobile ? 40 : 60), y: isMobile ? 100 : 120 },
          { id: 'bottom-center', x: screenWidth / 2, y: screenHeight - (isMobile ? 80 : 100) }
        ];

        // Find the closest snap point
        const closest = points.reduce((prev, curr) => {
          const distPrev = Math.sqrt(Math.pow(x - prev.x, 2) + Math.pow(y - prev.y, 2));
          const distCurr = Math.sqrt(Math.pow(x - curr.x, 2) + Math.pow(y - curr.y, 2));
          return distCurr < distPrev ? curr : prev;
        });

        currentZone.current = closest.id;
        snapToZone.current(closest.id);

        setTimeout(() => {
          isDragging.current = false;
        }, 100);
      }}
      dragConstraints={constraintsRef}
      dragElastic={0.05}
      onClick={() => {
        if (!isDragging.current) {
          window.open(settings?.find_us_link || "https://www.google.com/maps/search/?api=1&query=12+Rue+de+la+Pâtisserie+Paris", "_blank");
        }
      }}
      style={{ 
        left: '2rem', 
        top: '50%',
        position: 'fixed',
        zIndex: 9999,
        cursor: 'grab',
        pointerEvents: 'auto'
      }}
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
      className="bg-stone-900 text-white h-14 min-w-[3.5rem] px-4 hover:px-8 rounded-full shadow-2xl flex items-center justify-center gap-2 group overflow-hidden hover:bg-stone-800 transition-[padding,background-color] duration-500"
    >
      <Globe size={20} className="group-hover:rotate-12 transition-transform flex-shrink-0" />
      <span className={`transition-all duration-500 overflow-hidden whitespace-nowrap text-xs font-bold uppercase tracking-widest ${isDraggingState ? 'max-w-0' : 'max-w-0 group-hover:max-w-xs'}`}>
        {lang === 'fr' ? 'Nous trouver' : 'Find us'}
      </span>
    </motion.div>
  </>
);
}
