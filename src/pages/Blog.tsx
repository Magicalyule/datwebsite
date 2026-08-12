import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search } from 'lucide-react';
import { format } from 'date-fns';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { motion, AnimatePresence } from 'motion/react';
import { DEPARTMENTS } from '../constants/departments';

export default function Blog() {
  const { posts } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedDept, setSelectedDept] = useState('');

  const publishedPosts = posts.filter(p => p.status === 'published').sort((a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime());
  
  const allTags = Array.from(new Set(publishedPosts.flatMap(p => p.tags)));
  const publishedDepartments = new Set(publishedPosts.map((post) => post.author.department));
  const allDepts = DEPARTMENTS.filter((department) => publishedDepartments.has(department));

  const filteredPosts = useMemo(() => {
    return publishedPosts.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = selectedTag ? p.tags.includes(selectedTag) : true;
      const matchesDept = selectedDept ? p.author.department === selectedDept : true;
      return matchesSearch && matchesTag && matchesDept;
    });
  }, [publishedPosts, searchQuery, selectedTag, selectedDept]);

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-white/5 pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-light tracking-widest text-white mb-4">ARTICLES & <span className="font-bold text-[#9b87f5]">ARCHIVE</span></h1>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mt-2">A curated collection of blog articles from the community.</p>
        </div>
        <Link to="/submit" className="h-12 px-8 bg-[#9b87f5]/10 border border-[#9b87f5]/50 text-[#9b87f5] font-bold uppercase tracking-[0.15em] text-[10px] flex items-center hover:bg-[#9b87f5] hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(155,135,245,0.1)] hover:shadow-[0_0_30px_rgba(155,135,245,0.4)] whitespace-nowrap shrink-0">
          Submit Article
        </Link>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Filters Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full lg:w-72 shrink-0 space-y-10 sticky top-32"
        >
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Search</label>
            <div className="relative h-12 w-full bg-white/5 border border-white/10 flex items-center backdrop-blur-sm group">
              <Search size={16} className="absolute left-4 text-slate-500 group-focus-within:text-[#9b87f5] transition-colors" />
              <input
                type="text"
                placeholder="Search concepts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-full pl-12 pr-4 bg-transparent border-none focus:outline-none text-[11px] uppercase tracking-widest text-white placeholder:text-slate-600"
              />
            </div>
          </div>

          {allDepts.length > 0 && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Department</label>
              <div className="flex flex-col gap-1 border-l border-white/5 pl-4">
                <button
                  onClick={() => setSelectedDept('')}
                  className={`text-[10px] text-left py-2 uppercase tracking-widest transition-all duration-300 ${!selectedDept ? 'text-[#9b87f5] font-bold translate-x-2' : 'text-slate-500 hover:text-white hover:translate-x-1'}`}
                >
                  All Departments
                </button>
                {allDepts.map(dept => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept)}
                    className={`text-[10px] text-left py-2 uppercase tracking-widest transition-all duration-300 ${selectedDept === dept ? 'text-[#9b87f5] font-bold translate-x-2' : 'text-slate-500 hover:text-white hover:translate-x-1'}`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          )}

          {allTags.length > 0 && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Topics</label>
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                    className={`text-[10px] px-3 py-1.5 uppercase tracking-widest transition-all duration-300 ${
                      selectedTag === tag ? 'bg-[#9b87f5]/20 text-[#9b87f5] border border-[#9b87f5]/50' : 'bg-white/5 text-slate-400 border border-transparent hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Posts Feed */}
        <div className="flex-1 w-full space-y-6">
          <AnimatePresence>
            {filteredPosts.map((post, i) => (
              <motion.article 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                key={post.id} 
                className="group relative bg-black/40 border border-white/5 hover:border-[#9b87f5]/30 transition-all duration-500 flex flex-col sm:flex-row overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(155,135,245,0.05)] backdrop-blur-sm"
              >
                {post.imageUrl && (
                  <div className="w-full sm:w-64 h-64 sm:h-auto shrink-0 border-b sm:border-b-0 sm:border-r border-white/5 overflow-hidden">
                     <img src={post.imageUrl || undefined} alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1 justify-center relative z-10 bg-gradient-to-r from-transparent to-[#0a0a0a]/50">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div className="flex items-center gap-3 text-[10px] text-slate-500 uppercase tracking-[0.15em]">
                      <span className="text-[#9b87f5] font-bold">{post.author.name}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{post.author.department}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-600 uppercase tracking-widest">
                      <span>{format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{Math.max(1, Math.ceil((post.content || '').trim().split(/\s+/).length / 200))} min read</span>
                    </div>
                  </div>
                  <Link to={`/archives/${post.id}`} className="block outline-none">
                    <h3 className="text-2xl md:text-3xl font-light mb-3 text-white group-hover:text-[#9b87f5] transition-colors duration-300 leading-tight">{post.title}</h3>
                    <div className="text-slate-400 line-clamp-3 mb-6 font-serif text-sm leading-relaxed prose-sm prose-invert [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{post.content}</Markdown></div>
                  </Link>
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-[9px] px-2 py-1 text-slate-500 uppercase tracking-widest">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
          
          {filteredPosts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-16 border border-white/5 text-center text-slate-500 text-[11px] uppercase tracking-[0.2em] flex flex-col items-center gap-4 bg-black/40 backdrop-blur-sm"
            >
              <div className="w-12 h-12 border border-slate-700 rounded-full flex items-center justify-center opacity-50">
                <Search size={20} />
              </div>
              <p>No articles found matching your current parameters.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
