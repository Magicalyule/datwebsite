import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import LinkExtension from '@tiptap/extension-link';
import { Markdown } from 'tiptap-markdown';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Bold, Italic, Strikethrough, Code, Link as LinkIcon, 
  Image as ImageIcon, Headphones, Video, MessageSquare, 
  List, ListOrdered, AlignLeft, Settings, Check, X,
  Undo, Redo, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import DepartmentInput from '../components/DepartmentInput';
import { Department } from '../constants/departments';
import { isValidDepartment, resolveDepartment } from '../utils/departments';

export default function Submit() {
  const { addPost } = useApp();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    content: '',
    name: '',
    bilkentId: '',
    department: '' as Department | '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      LinkExtension.configure({ openOnClick: false }),
      Markdown,
    ],
    content: formData.content,
    onUpdate: ({ editor }) => {
      setFormData(prev => ({ ...prev, content: (editor.storage as any).markdown.getMarkdown() }));
    },
    editorProps: {
      attributes: {
        class: 'w-full bg-transparent min-h-[60vh] focus:outline-none font-serif text-xl md:text-2xl leading-relaxed text-[#e0e0e0] overflow-hidden cursor-text prose prose-invert prose-p:my-2 prose-blockquote:border-[#9b87f5] prose-blockquote:border-l-4 prose-blockquote:pl-4 prose-blockquote:italic max-w-none prose-img:rounded-md prose-img:max-w-full prose-img:h-auto',
      },
    },
  });

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      editor.chain().focus().setImage({ src: base64 }).run();
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const resolvedDepartment = resolveDepartment(formData.department);
    if (!resolvedDepartment) return;

    setIsSubmitting(true);
    
    const editorContent = editor ? (editor.storage as any).markdown.getMarkdown() : '';
    
    setTimeout(() => {
      addPost({
        title: formData.title,
        content: `**${formData.subtitle}**

${editorContent}`,
        author: {
          name: formData.name,
          bilkentId: formData.bilkentId,
          department: resolvedDepartment
        },
        tags: [],
        });
      setIsSubmitting(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#050505] overflow-y-auto overflow-x-hidden flex flex-col text-[#e0e0e0] selection:bg-[#9b87f5] selection:text-black">
      {/* Hidden File Input for Image Uploads */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageUpload} 
        accept="image/*" 
        className="hidden" 
      />

      {/* Top Header / Nav - STICKY */}
      <header className="sticky top-0 z-[110] h-16 border-b border-white/5 flex items-center justify-between px-4 sm:px-6 bg-[#050505] shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/archives')} className="text-slate-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase tracking-widest text-slate-400">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
            Draft
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          
          <button onClick={() => setStep(2)} className="px-5 py-2 bg-[#9b87f5] hover:bg-white text-black transition-colors text-[11px] font-bold uppercase tracking-widest rounded-sm">
            Continue
          </button>
        </div>
      </header>

      {/* Floating Formatting Toolbar - STICKY directly below header */}
      <div className="sticky top-16 z-[105] w-full border-b border-white/5 bg-[#050505]/95 backdrop-blur-sm shrink-0 flex items-center justify-center py-2 px-4 overflow-x-auto">
        <div className="flex items-center gap-1 sm:gap-2 text-slate-400">
          <button className={`p-2 rounded transition-colors ${editor?.isActive('link') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Undo"><Undo size={16} /></button>
          <button className={`p-2 rounded transition-colors ${editor?.isActive('link') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Redo"><Redo size={16} /></button>
          <div className="w-px h-6 bg-white/10 mx-1 sm:mx-2" />
          
          <button className="flex items-center gap-1 px-3 py-1.5 hover:bg-white/10 hover:text-white rounded transition-colors text-sm">
            Style <ChevronDown size={14} />
          </button>
          
          <div className="w-px h-6 bg-white/10 mx-1 sm:mx-2" />
          <button onClick={() => editor?.chain().focus().toggleBold().run()} className={`p-2 rounded transition-colors ${editor?.isActive('bold') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Bold"><Bold size={16} /></button>
          <button onClick={() => editor?.chain().focus().toggleItalic().run()} className={`p-2 rounded transition-colors ${editor?.isActive('italic') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Italic"><Italic size={16} /></button>
          <button onClick={() => editor?.chain().focus().toggleStrike().run()} className={`p-2 rounded transition-colors ${editor?.isActive('strike') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Strikethrough"><Strikethrough size={16} /></button>
          <button onClick={() => editor?.chain().focus().toggleCode().run()} className={`p-2 rounded transition-colors ${editor?.isActive('code') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Code"><Code size={16} /></button>
          
          <div className="w-px h-6 bg-white/10 mx-1 sm:mx-2" />
          <button onClick={() => setLink()} className={`p-2 rounded transition-colors ${editor?.isActive('link') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Link"><LinkIcon size={16} /></button>
          <button onClick={() => fileInputRef.current?.click()} className="p-2 hover:bg-[#9b87f5]/20 hover:text-[#9b87f5] rounded transition-colors" title="Upload Image"><ImageIcon size={16} /></button>
          <button onClick={() => editor?.chain().focus().toggleBlockquote().run()} className={`p-2 rounded transition-colors ${editor?.isActive('blockquote') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Quote"><MessageSquare size={16} /></button>
          
          <div className="w-px h-6 bg-white/10 mx-1 sm:mx-2" />
          <button onClick={() => editor?.chain().focus().toggleBulletList().run()} className={`p-2 rounded transition-colors ${editor?.isActive('bulletList') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Bulleted List"><List size={16} /></button>
          <button onClick={() => editor?.chain().focus().toggleOrderedList().run()} className={`p-2 rounded transition-colors ${editor?.isActive('orderedList') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 hover:text-white'}`} title="Numbered List"><ListOrdered size={16} /></button>
        </div>
      </div>

      {/* Editor Canvas */}
      <div className="flex-1 w-full bg-[#050505] p-4 sm:p-10 pb-48">
        <div className="max-w-3xl mx-auto space-y-6">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full bg-transparent text-4xl md:text-6xl font-serif text-white placeholder:text-slate-600 focus:outline-none tracking-tight"
          />
          <input
            type="text"
            name="subtitle"
            value={formData.subtitle}
            onChange={handleChange}
            placeholder="Add a subtitle..."
            className="w-full bg-transparent text-xl md:text-2xl font-light text-slate-300 placeholder:text-slate-600 focus:outline-none"
          />
          
          <div className="flex items-center gap-3 py-4 border-b border-white/5 mb-8">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-slate-400">
              <span className="text-xs uppercase">{formData.name ? formData.name.substring(0,2) : 'AN'}</span>
            </div>
            <button onClick={() => setStep(2)} className="text-sm text-slate-400 hover:text-[#9b87f5] transition-colors flex items-center gap-2">
              {formData.name || 'Add Author'} <span className="text-xl leading-none">+</span>
            </button>
          </div>

          <div onClick={() => editor?.commands.focus()} className="cursor-text min-h-[60vh]"><EditorContent editor={editor} /></div>
        </div>
      </div>

      {/* Credentials / Submit Modal */}
      <AnimatePresence>
        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0a0a0a] border border-white/10 w-full max-w-md p-10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <h2 className="text-xl font-light tracking-widest uppercase text-white">AUTHOR <span className="font-bold text-[#9b87f5]">DETAILS</span></h2>
                <button type="button" onClick={() => setStep(1)} className="text-slate-500 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5]">Full Name *</label>
                  <input
                    required
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="h-12 w-full px-4 bg-white/5 border border-white/10 focus:outline-none focus:border-[#9b87f5]/50 text-sm text-white transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="bilkentId" className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5]">Bilkent ID *</label>
                  <input
                    required
                    type="text"
                    id="bilkentId"
                    name="bilkentId"
                    value={formData.bilkentId}
                    onChange={handleChange}
                    placeholder="e.g. 22100000"
                    className="h-12 w-full px-4 bg-white/5 border border-white/10 focus:outline-none focus:border-[#9b87f5]/50 text-sm text-white transition-colors placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="department" className="block text-[10px] font-bold uppercase tracking-widest text-[#9b87f5]">Department *</label>
                  <DepartmentInput
                    id="department"
                    value={formData.department}
                    onChange={(department) => setFormData((prev) => ({ ...prev, department }))}
                    required
                    className="h-12 w-full px-4 bg-white/5 border border-white/10 focus:outline-none focus:border-[#9b87f5]/50 text-sm text-white transition-colors"
                  />
                </div>
                
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.name || !formData.bilkentId || !isValidDepartment(formData.department) || !formData.title || !formData.content}
                  className="h-14 w-full mt-6 bg-[#9b87f5] text-black font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-white transition-all disabled:opacity-50 disabled:bg-white/10 disabled:text-slate-500 shadow-lg"
                >
                  {isSubmitting ? 'SAVING DRAFT...' : 'SAVE & SUBMIT TO EDITOR'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
