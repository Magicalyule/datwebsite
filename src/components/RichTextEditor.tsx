import React, { useCallback, useRef, useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import { Markdown } from 'tiptap-markdown';
import { Bold, Italic, Strikethrough, Code, Link as LinkIcon, Image as ImageIcon, MessageSquare, List, ListOrdered } from 'lucide-react';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  minHeight?: string;
}

export default function RichTextEditor({ content, onChange, minHeight = "min-h-[200px]" }: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }),
      Markdown,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange((editor.storage as any).markdown.getMarkdown());
    },
    editorProps: {
      attributes: {
        class: `prose prose-invert prose-p:my-2 prose-blockquote:border-[#9b87f5] prose-blockquote:border-l-4 prose-blockquote:pl-4 prose-blockquote:italic max-w-none prose-img:rounded-md prose-img:max-w-full prose-img:h-auto focus:outline-none w-full ${minHeight} text-[#e0e0e0] font-serif leading-relaxed`,
      },
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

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

  const addImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      editor.chain().focus().setImage({ src: base64 }).run();
    };
    reader.readAsDataURL(file);
  };

  if (!editor) return null;

  return (
    <div className="w-full border border-white/10 rounded-sm overflow-hidden flex flex-col bg-black/20">
      <div className="flex items-center flex-wrap gap-1 p-2 border-b border-white/10 bg-black/40">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('bold') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><Bold size={14} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('italic') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><Italic size={14} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('strike') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><Strikethrough size={14} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleCode().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('code') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><Code size={14} /></button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button type="button" onClick={setLink} className={`p-1.5 rounded transition-colors ${editor.isActive('link') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><LinkIcon size={14} /></button>
        <input type="file" ref={fileInputRef} onChange={addImage} accept="image/*" className="hidden" />
        <button type="button" onClick={() => fileInputRef.current?.click()} className="p-1.5 hover:bg-white/10 text-slate-300 rounded transition-colors"><ImageIcon size={14} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('blockquote') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><MessageSquare size={14} /></button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('bulletList') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><List size={14} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`p-1.5 rounded transition-colors ${editor.isActive('orderedList') ? 'bg-[#9b87f5]/20 text-[#9b87f5]' : 'hover:bg-white/10 text-slate-300'}`}><ListOrdered size={14} /></button>
      </div>
      <div className="p-3 flex-1 bg-white/5 cursor-text" onClick={() => editor.commands.focus()}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
