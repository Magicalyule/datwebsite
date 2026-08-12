import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Book, Link as LinkIcon, FileText, Search, PlaySquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Resources() {
  const { resources } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResources = resources.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-white/5 pb-10"
      >
        <h1 className="text-4xl md:text-5xl font-light tracking-widest text-white mb-4">ARCHIVE <span className="font-bold text-[#9b87f5]">RESOURCES</span></h1>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mt-2">Foundational texts, PDFs, and related references for the dialectical study of technology.</p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full md:w-72 shrink-0 space-y-8 sticky top-32"
        >
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Search Library</label>
            <div className="relative h-12 w-full bg-white/5 border border-white/10 flex items-center backdrop-blur-sm group">
              <Search size={16} className="absolute left-4 text-slate-500 group-focus-within:text-[#9b87f5] transition-colors" />
              <input
                type="text"
                placeholder="Search authors, tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-full pl-12 pr-4 bg-transparent border-none focus:outline-none text-[11px] uppercase tracking-widest text-white placeholder:text-slate-600"
              />
            </div>
          </div>
        </motion.div>

        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredResources.map((resource, i) => (
              <motion.a 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                key={resource.id} 
                href={resource.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group bg-black/40 border border-white/5 p-8 hover:border-[#9b87f5]/40 transition-all duration-500 flex flex-col h-full hover:shadow-[0_0_20px_rgba(155,135,245,0.05)] backdrop-blur-sm shadow-lg"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 border border-white/10 text-[#9b87f5] group-hover:scale-110 transition-transform duration-500">
                    {resource.type === 'pdf' ? <FileText size={20} /> : resource.type === 'video' ? <PlaySquare size={20} /> : resource.type === 'link' ? <LinkIcon size={20} /> : <Book size={20} />}
                  </div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{resource.type}</span>
                </div>
                <h3 className="text-2xl font-light text-white mb-3 group-hover:text-[#9b87f5] transition-colors duration-300">{resource.title}</h3>
                <p className="text-base font-serif text-slate-400 mb-8 flex-1 italic">By {resource.author}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto border-t border-white/5 pt-6">
                  {resource.tags.map(tag => (
                    <span key={tag} className="text-[9px] bg-white/5 px-2 py-1 border border-transparent text-slate-400 uppercase tracking-widest group-hover:border-white/10 transition-colors">
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
          {filteredResources.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-1 md:col-span-2 p-16 border border-white/5 text-center text-slate-500 bg-black/40 text-[11px] uppercase tracking-[0.2em] backdrop-blur-sm"
            >
              No resources found matching criteria.
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
