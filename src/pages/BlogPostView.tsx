import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { format } from 'date-fns';
import { ArrowLeft } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function BlogPostView() {
  const { id } = useParams<{ id: string }>();
  const { posts } = useApp();
  const navigate = useNavigate();

  const post = posts.find(p => p.id === id);

  if (!post || (post.status !== 'published' && !window.location.pathname.includes('/admin'))) {
    return (
      <div className="max-w-3xl mx-auto py-24 text-center border border-white/5 bg-black/40 backdrop-blur-sm p-12">
        <h1 className="text-4xl font-light tracking-widest mb-6 text-white uppercase">Record Not Found</h1>
        <p className="text-slate-400 mb-8 uppercase tracking-widest text-[11px]">The requested document does not exist or has been redacted.</p>
        <button onClick={() => navigate('/archives')} className="px-6 h-12 bg-white/5 border border-white/10 hover:bg-[#9b87f5] hover:text-black transition-colors uppercase tracking-[0.2em] text-[10px] font-bold inline-flex items-center gap-2">
          <ArrowLeft size={14} /> Return to Archive
        </button>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto">
      <Link to="/archives" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-500 hover:text-[#9b87f5] transition-colors mb-8 relative z-20">
        <ArrowLeft size={14} /> BACK TO ARCHIVE
      </Link>
      
      <header className="mb-12 border border-white/5 bg-[#050505] shadow-2xl overflow-hidden rounded-sm relative">
        <div className="absolute inset-0 bg-gradient-to-br from-black to-[#050505] z-0"></div>
        
        {post.imageUrl && (
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-1000 z-0"
            style={{ backgroundImage: `url(${post.imageUrl})` }}
          ></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-0"></div>
        
        <div className="relative z-10 p-8 md:p-16 pt-24 md:pt-32 flex flex-col justify-end min-h-[300px] md:min-h-[400px]">
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="text-[9px] uppercase tracking-widest px-3 py-1.5 bg-black/50 border border-white/10 text-[#9b87f5] backdrop-blur-md">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-8 leading-tight drop-shadow-lg">{post.title}</h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-[11px] uppercase tracking-widest text-slate-400 border-l border-[#9b87f5]/50 pl-6 py-2">
            <div>
              <div className="text-white font-bold mb-1">{post.author.name}</div>
              <div>{post.author.department}</div>
            </div>
            <div className="sm:ml-auto sm:text-right">
              <div className="flex items-center sm:justify-end gap-3 text-white font-bold mb-1">
                <span>{format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}</span>
                <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                <span>{Math.max(1, Math.ceil((post.content || '').trim().split(/\s+/).length / 200))} min read</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="prose bg-black/40 border border-white/5 p-8 md:p-12 shadow-xl relative z-10 mb-12">
        <Markdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </Markdown>
      </div>
    </article>
  );
}
