import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, LogIn, Edit2, X, Check } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { BlogPost, Event, Resource } from '../types';

export default function Admin() {
  const { 
    posts, events, resources, 
    updatePostStatus, updatePost, deletePost, 
    addEvent, updateEvent, deleteEvent, 
    addResource, updateResource, deleteResource 
  } = useApp();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'submissions' | 'events' | 'resources'>('submissions');
  const [submissionFilter, setSubmissionFilter] = useState<'all' | 'pending' | 'published' | 'rejected'>('all');
  
  // Modals state
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

  // New Creation state
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '', imageUrl: '', guestSpeaker: '', collaboration: '' });
  const [newResource, setNewResource] = useState({ title: '', author: '', url: '', type: 'pdf' as 'pdf'|'video'|'link', tags: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1917diyalektik.' || password === 'devrimvesosyalizm1917.') {
      setIsAuthenticated(true);
    } else {
      alert('Unauthorized access attempt logged.');
    }
  };

  const filteredPosts = posts.filter(post => submissionFilter === 'all' || post.status === submissionFilter);

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-24 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-white/10 p-10 bg-black/50 backdrop-blur-md shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-4">
            <LogIn size={24} className="text-[#9b87f5]" />
            <h1 className="text-2xl font-light tracking-widest text-white uppercase">System <span className="font-bold text-[#9b87f5]">Access</span></h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500">Passcode</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full h-12 px-4 bg-white/5 border border-white/10 focus:outline-none focus:border-[#9b87f5]/50 transition-colors tracking-widest text-sm text-white"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="h-12 w-full bg-white text-black font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-[#9b87f5] transition-colors shadow-lg">
              Authenticate
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8 bg-black/40 border border-white/5 flex flex-col p-8 backdrop-blur-md relative z-10 min-h-[70vh]">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-6 gap-6">
        <div className="flex items-center gap-4">
          <span className="text-xl font-light tracking-widest text-white uppercase">Admin <span className="font-bold text-[#9b87f5]">Terminal</span></span>
          <div className="flex gap-1.5 animate-pulse">
            <div className="w-1.5 h-1.5 bg-[#9b87f5]"></div>
            <div className="w-1.5 h-1.5 bg-[#9b87f5]/50"></div>
            <div className="w-1.5 h-1.5 bg-[#9b87f5]/20"></div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['submissions', 'events', 'resources'] as const).map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 h-10 font-bold uppercase tracking-[0.15em] text-[10px] transition-all ${activeTab === tab ? 'bg-white text-black' : 'bg-white/5 text-slate-400 border border-white/5 hover:text-white hover:bg-white/10'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'submissions' && (
          <motion.div key="submissions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">MANUSCRIPT QUEUE ({filteredPosts.length})</div>
              <div className="flex gap-2 p-1 bg-white/5 border border-white/5">
                {(['all', 'pending', 'published', 'rejected'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setSubmissionFilter(f)}
                    className={`px-4 py-1.5 text-[9px] uppercase tracking-widest font-bold transition-colors ${submissionFilter === f ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'text-slate-500 hover:text-white'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid gap-4">
              {filteredPosts.map(post => (
                <div key={post.id} className={`bg-black/50 p-6 border transition-colors ${post.status === 'pending' ? 'border-[#9b87f5]/30' : 'border-white/5 hover:border-white/20'} flex flex-col md:flex-row gap-6 justify-between items-start md:items-center`}>
                  <div className="flex-1 space-y-3 cursor-pointer group" onClick={() => setEditingPost(post)}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[12px] font-bold text-white group-hover:text-[#9b87f5] transition-colors">{post.author.name} <span className="font-normal text-slate-500 ml-2">({post.author.bilkentId})</span></span>
                      <span className={`text-[9px] px-3 py-1 uppercase tracking-[0.2em] font-bold ${
                        post.status === 'published' ? 'bg-white/10 text-slate-300' :
                        post.status === 'rejected' ? 'bg-red-900/30 text-red-400' :
                        'bg-[#9b87f5]/20 text-[#9b87f5]'
                      }`}>
                        {post.status}
                      </span>
                    </div>
                    <h3 className="text-lg text-slate-200 font-light">{post.title}</h3>
                    <div className="flex gap-2 items-center flex-wrap">
                      {post.tags.map(t => <span key={t} className="text-[9px] px-2 py-1 bg-white/5 text-slate-400 uppercase tracking-widest">#{t}</span>)}
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-center shrink-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto justify-end">
                    {post.status === 'pending' && (
                      <>
                        <button onClick={(e) => { e.stopPropagation(); updatePostStatus(post.id, 'published'); }} className="text-[10px] text-green-400 uppercase tracking-[0.15em] hover:text-green-300 font-bold px-3 py-2 bg-green-500/10">Approve</button>
                        <button onClick={(e) => { e.stopPropagation(); updatePostStatus(post.id, 'rejected'); }} className="text-[10px] text-red-400 uppercase tracking-[0.15em] hover:text-red-300 font-bold px-3 py-2 bg-red-500/10">Reject</button>
                      </>
                    )}
                    {post.status === 'published' && (
                      <button onClick={(e) => { e.stopPropagation(); updatePostStatus(post.id, 'pending'); }} className="text-[10px] text-slate-400 uppercase tracking-[0.15em] hover:text-white font-bold px-3 py-2 bg-white/5">Unpublish</button>
                    )}
                    {post.status === 'rejected' && (
                      <button onClick={(e) => { e.stopPropagation(); updatePostStatus(post.id, 'pending'); }} className="text-[10px] text-slate-400 uppercase tracking-[0.15em] hover:text-white font-bold px-3 py-2 bg-white/5">Re-Evaluate</button>
                    )}
                    <button onClick={(e) => { e.stopPropagation(); if(window.confirm('Delete permanently?')) deletePost(post.id); }} className="p-2 text-slate-500 hover:text-red-500 transition-colors border border-transparent hover:border-red-500/30">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {filteredPosts.length === 0 && <p className="text-[11px] text-slate-500 uppercase tracking-widest p-8 text-center border border-white/5">No submissions match the filter.</p>}
            </div>
          </motion.div>
        )}

        {activeTab === 'events' && (
          <motion.div key="events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-4 border-b border-white/5 pb-4">SCHEDULE EVENT</div>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (!newEvent.title || !newEvent.date) return;
                addEvent({ ...newEvent, date: new Date(newEvent.date).toISOString() });
                setNewEvent({ title: '', description: '', date: '', location: '', imageUrl: '', guestSpeaker: '', collaboration: '' });
              }} className="bg-black/30 border border-white/5 p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Title *</label>
                    <input required type="text" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Date & Time *</label>
                    <input required type="datetime-local" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50 [color-scheme:dark]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Location *</label>
                    <input required type="text" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Poster Image URL</label>
                    <input type="url" value={newEvent.imageUrl} onChange={e => setNewEvent({...newEvent, imageUrl: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" placeholder="https://..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Guest Speaker</label>
                    <input type="text" value={newEvent.guestSpeaker} onChange={e => setNewEvent({...newEvent, guestSpeaker: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" placeholder="e.g. Dr. Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">In Collaboration With</label>
                    <input type="text" value={newEvent.collaboration} onChange={e => setNewEvent({...newEvent, collaboration: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" placeholder="e.g. History Society" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Description *</label>
                  <textarea required value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="w-full p-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50 min-h-[80px]" />
                </div>
                <button type="submit" className="h-10 px-6 bg-white text-black font-bold uppercase tracking-[0.15em] text-[10px] hover:bg-[#9b87f5] transition-colors flex items-center gap-2">
                  <Plus size={14} /> BROADCAST
                </button>
              </form>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-4 border-b border-white/5 pb-4">CHRONOLOGY</div>
              <div className="grid gap-3">
                {events.map(event => (
                  <div key={event.id} onClick={() => setEditingEvent(event)} className="bg-black/50 border border-white/5 p-4 flex justify-between items-center group cursor-pointer hover:border-[#9b87f5]/30 transition-colors">
                    <div className="flex items-center gap-6">
                      {event.imageUrl && (
                        <div className="w-12 h-16 shrink-0 bg-black/80 border border-white/5 overflow-hidden">
                          <img src={event.imageUrl || undefined} alt="" className="w-full h-full object-cover opacity-80" />
                        </div>
                      )}
                      <div>
                        <h4 className="text-sm font-bold text-white mb-2">{event.title}</h4>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest flex flex-wrap items-center gap-3">
                          <span className="text-[#9b87f5]">{format(new Date(event.date), 'MMM dd, yyyy • HH:mm')}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); deleteEvent(event.id); }} className="p-3 text-slate-500 hover:text-red-500 transition-colors bg-white/5 opacity-0 group-hover:opacity-100">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {events.length === 0 && <p className="text-[11px] text-slate-500 uppercase tracking-widest text-center p-8 border border-white/5">No events scheduled.</p>}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'resources' && (
          <motion.div key="resources" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-4 border-b border-white/5 pb-4">ADD RESOURCE</div>
              <form onSubmit={(e) => {
                e.preventDefault();
                if (!newResource.title || !newResource.url) return;
                addResource({ ...newResource, tags: newResource.tags.split(',').map(t => t.trim()).filter(Boolean) });
                setNewResource({ title: '', author: '', url: '', type: 'pdf', tags: '' });
              }} className="bg-black/30 border border-white/5 p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Title *</label>
                    <input required type="text" value={newResource.title} onChange={e => setNewResource({...newResource, title: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Author / Source</label>
                    <input type="text" value={newResource.author} onChange={e => setNewResource({...newResource, author: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Type</label>
                    <select value={newResource.type} onChange={e => setNewResource({...newResource, type: e.target.value as any})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-[11px] text-white focus:outline-none focus:border-[#9b87f5]/50 uppercase tracking-widest">
                      <option value="pdf">PDF / Document</option>
                      <option value="video">Video</option>
                      <option value="link">Web Link</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">Tags (Comma separated)</label>
                    <input type="text" value={newResource.tags} onChange={e => setNewResource({...newResource, tags: e.target.value})} placeholder="e.g. Cybernetics, PDF" className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-[#9b87f5]">URL *</label>
                  <input required type="url" value={newResource.url} onChange={e => setNewResource({...newResource, url: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#9b87f5]/50" placeholder="https://..." />
                </div>
                <button type="submit" className="h-10 px-6 bg-white text-black font-bold uppercase tracking-[0.15em] text-[10px] hover:bg-[#9b87f5] transition-colors flex items-center gap-2">
                  <Plus size={14} /> ADD RESOURCE
                </button>
              </form>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-4 border-b border-white/5 pb-4">RESOURCE LIBRARY</div>
              <div className="grid gap-3">
                {resources.map(resource => (
                  <div key={resource.id} onClick={() => setEditingResource(resource)} className="bg-black/50 border border-white/5 p-5 flex justify-between items-center group cursor-pointer hover:border-[#9b87f5]/30 transition-colors">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[9px] bg-white/10 px-2 py-1 text-[#9b87f5] uppercase tracking-widest font-bold">{resource.type}</span>
                        <h4 className="text-sm font-bold text-white">{resource.title}</h4>
                      </div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center gap-3 mt-1">
                        {resource.author && <span className="text-slate-300">{resource.author}</span>}
                        {resource.author && <span className="w-1 h-1 rounded-full bg-slate-700"></span>}
                        <span className="truncate max-w-[200px] md:max-w-[400px] normal-case text-slate-500">{resource.url}</span>
                      </div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); deleteResource(resource.id); }} className="p-3 text-slate-500 hover:text-red-500 transition-colors bg-white/5 opacity-0 group-hover:opacity-100">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {resources.length === 0 && <p className="text-[11px] text-slate-500 uppercase tracking-widest text-center p-8 border border-white/5">No resources available.</p>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editor Modals */}
      <AnimatePresence>
        {editingPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-[#080808] border border-white/10 p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-light text-white tracking-widest">EDIT SUBMISSION</h2>
                <button onClick={() => setEditingPost(null)} className="text-slate-500 hover:text-white"><X size={24}/></button>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Title</label>
                  <input type="text" value={editingPost.title} onChange={e => setEditingPost({...editingPost, title: e.target.value})} className="w-full h-12 px-4 bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#9b87f5]" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Tags (Comma Separated)</label>
                  <input type="text" value={editingPost.tags.join(', ')} onChange={e => setEditingPost({...editingPost, tags: e.target.value.split(',').map(t=>t.trim()).filter(Boolean)})} className="w-full h-12 px-4 bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#9b87f5]" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Banner Image URL</label>
                  <input type="text" value={editingPost.imageUrl || ''} onChange={e => setEditingPost({...editingPost, imageUrl: e.target.value})} className="w-full h-12 px-4 bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#9b87f5]" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Content</label>
                  <textarea value={editingPost.content} onChange={e => setEditingPost({...editingPost, content: e.target.value})} className="w-full h-64 p-4 bg-white/5 border border-white/10 text-white font-serif focus:outline-none focus:border-[#9b87f5]" />
                </div>
                <div className="flex justify-end gap-4">
                  <button onClick={() => setEditingPost(null)} className="px-6 h-12 bg-white/5 text-white font-bold uppercase tracking-widest text-[10px] hover:bg-white/10">Cancel</button>
                  <button onClick={() => { updatePost(editingPost.id, editingPost); setEditingPost(null); }} className="px-6 h-12 bg-[#9b87f5] text-black font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-colors">Save Changes</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {editingEvent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-[#080808] border border-white/10 p-8 w-full max-w-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-light text-white tracking-widest">EDIT EVENT</h2>
                <button onClick={() => setEditingEvent(null)} className="text-slate-500 hover:text-white"><X size={24}/></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Title</label>
                  <input type="text" value={editingEvent.title} onChange={e => setEditingEvent({...editingEvent, title: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Location</label>
                  <input type="text" value={editingEvent.location} onChange={e => setEditingEvent({...editingEvent, location: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Poster URL</label>
                  <input type="text" value={editingEvent.imageUrl || ''} onChange={e => setEditingEvent({...editingEvent, imageUrl: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Guest Speaker</label>
                  <input type="text" value={editingEvent.guestSpeaker || ''} onChange={e => setEditingEvent({...editingEvent, guestSpeaker: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">In Collaboration With</label>
                  <input type="text" value={editingEvent.collaboration || ''} onChange={e => setEditingEvent({...editingEvent, collaboration: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Description</label>
                  <textarea value={editingEvent.description} onChange={e => setEditingEvent({...editingEvent, description: e.target.value})} className="w-full h-32 p-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button onClick={() => setEditingEvent(null)} className="px-6 h-10 bg-white/5 text-white font-bold uppercase tracking-widest text-[10px]">Cancel</button>
                  <button onClick={() => { updateEvent(editingEvent.id, editingEvent); setEditingEvent(null); }} className="px-6 h-10 bg-[#9b87f5] text-black font-bold uppercase tracking-widest text-[10px]">Save</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {editingResource && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-[#080808] border border-white/10 p-8 w-full max-w-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-light text-white tracking-widest">EDIT RESOURCE</h2>
                <button onClick={() => setEditingResource(null)} className="text-slate-500 hover:text-white"><X size={24}/></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Title</label>
                  <input type="text" value={editingResource.title} onChange={e => setEditingResource({...editingResource, title: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Author</label>
                  <input type="text" value={editingResource.author || ''} onChange={e => setEditingResource({...editingResource, author: e.target.value})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5] mb-2">Tags</label>
                  <input type="text" value={editingResource.tags.join(', ')} onChange={e => setEditingResource({...editingResource, tags: e.target.value.split(',').map(t=>t.trim()).filter(Boolean)})} className="w-full h-10 px-3 bg-white/5 border border-white/10 text-white focus:outline-none" />
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button onClick={() => setEditingResource(null)} className="px-6 h-10 bg-white/5 text-white font-bold uppercase tracking-widest text-[10px]">Cancel</button>
                  <button onClick={() => { updateResource(editingResource.id, editingResource); setEditingResource(null); }} className="px-6 h-10 bg-[#9b87f5] text-black font-bold uppercase tracking-widest text-[10px]">Save</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
