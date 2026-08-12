import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';
import { MapPin, Calendar, ArrowRight, User, Users } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { motion } from 'motion/react';

export default function Home() {
  const { posts, events } = useApp();
  
  // Events
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date()).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Posts for Latest & Browse
  const publishedPosts = posts.filter(p => p.status === 'published').sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime());
  const latestPosts = publishedPosts.slice(0, 3);

  return (
    <div className="space-y-32">
      
      {/* HERO SECTION: UPCOMING EVENTS */}
      <section className="relative">
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-10">
          <h2 className="text-[12px] uppercase tracking-[0.2em] text-[#9b87f5] font-bold flex items-center gap-3">
            <span className="w-2 h-2 bg-[#9b87f5] rounded-full animate-pulse"></span>
            Upcoming Events
          </h2>
        </div>
        
        {upcomingEvents.length > 0 ? (
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-12 hide-scrollbar px-4 md:px-0">
            {upcomingEvents.map((event, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                key={event.id} 
                className="snap-center shrink-0 w-full flex flex-col md:flex-row gap-6 md:gap-10 items-center bg-black/20 p-6 md:p-12 border border-white/5 relative group"
              >
                {/* Background ambient glow based on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>

                {/* Event Image (Mobile: Landscape/Banner, Desktop: A4 Poster) */}
                <div className="w-full h-48 md:h-auto md:w-[320px] shrink-0 md:aspect-[1/1.414] bg-black/40 border border-white/10 relative overflow-hidden shadow-2xl z-10">
                  {event.imageUrl ? (
                    <img src={event.imageUrl || undefined} alt={event.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/10 p-6 text-center">
                      <span className="font-serif italic text-4xl md:text-5xl mb-4">DAT</span>
                      <span className="text-[10px] uppercase tracking-widest font-sans">Visual Unavailable</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none opacity-60" />
                </div>

                {/* Event Details */}
                <div className="space-y-8 flex-1 z-10">
                  <div className="space-y-4">
                    <span className="px-3 py-1.5 border border-white/20 text-[#9b87f5] text-[10px] uppercase tracking-widest bg-white/5 backdrop-blur-md inline-block">Upcoming</span>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight drop-shadow-lg">{event.title}</h3>
                  </div>
                  
                  <div className="text-[11px] md:text-xs text-slate-300 uppercase tracking-widest space-y-4 border-l border-white/10 pl-6 py-2">
                    <div className="flex items-center gap-4">
                      <Calendar size={16} className="text-[#9b87f5]" />
                      <span className="font-bold text-white">{format(new Date(event.date), 'MMMM dd, yyyy')}</span>
                      <span className="text-slate-500">at</span>
                      <span className="font-bold text-white">{format(new Date(event.date), 'HH:mm')}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <MapPin size={16} className="text-[#9b87f5]" />
                      <span>{event.location}</span>
                    </div>
                    {event.guestSpeaker && (
                      <div className="flex items-center gap-4 text-white">
                        <User size={16} className="text-[#9b87f5]" />
                        <span>Speaker: <span className="font-bold">{event.guestSpeaker}</span></span>
                      </div>
                    )}
                    {event.collaboration && (
                      <div className="flex items-center gap-4 text-white">
                        <Users size={16} className="text-[#9b87f5]" />
                        <span>In Collab With: <span className="font-bold">{event.collaboration}</span></span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-base font-serif text-slate-400 line-clamp-4 leading-relaxed max-w-lg">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="p-32 border border-white/5 text-center text-slate-500 bg-black/20 text-xs uppercase tracking-[0.2em] shadow-2xl">
            No upcoming events scheduled.
          </div>
        )}
      </section>

      {/* 2. LATEST ARTICLES */}
      <section className="space-y-10 relative z-20">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-[12px] uppercase tracking-[0.2em] text-white font-bold">Latest Syntheses</h2>
          <Link to="/archives" className="text-[10px] uppercase tracking-widest text-[#9b87f5] hover:text-white transition-colors flex items-center gap-2 group">
            View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map((post, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={post.id} 
              className="h-full"
            >
              <Link to={`/archives/${post.id}`} className="group flex flex-col bg-black/40 border border-white/5 hover:border-white/20 transition-all duration-500 h-full shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                {post.imageUrl && (
                  <div className="w-full h-56 overflow-hidden border-b border-white/5">
                    <img src={post.imageUrl || undefined} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.slice(0,2).map(tag => (
                      <span key={tag} className="text-[9px] bg-white/5 px-2 py-1 text-slate-400 uppercase tracking-widest border border-white/5">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl md:text-2xl font-light mb-4 text-white group-hover:text-slate-300 transition-colors leading-tight">{post.title}</h3>
                  <p className="text-slate-400 line-clamp-3 mb-8 font-serif text-sm flex-1 leading-relaxed">{post.content}</p>
                  <div className="text-[9px] text-slate-500 uppercase tracking-[0.15em] mt-auto border-t border-white/5 pt-4 flex justify-between items-center">
                    <div className="text-white font-bold">{post.author.name}</div>
                    <div className="flex items-center gap-2 opacity-70">
                      <span>{format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{Math.max(1, Math.ceil((post.content || '').trim().split(/\s+/).length / 200))} min read</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
          {latestPosts.length === 0 && (
            <div className="col-span-3 p-16 border border-white/5 text-center text-slate-500 bg-black/20 text-[10px] uppercase tracking-[0.2em]">
              No published essays yet.
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
