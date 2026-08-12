const fs = require('fs');

// RichTextEditor.tsx
let rtfContent = fs.readFileSync('src/components/RichTextEditor.tsx', 'utf8');
rtfContent = rtfContent.replace("editor.storage.markdown.getMarkdown()", "editor.storage.markdown?.getMarkdown() || ''");
// Alternatively, cast to any to avoid TypeScript complaining about 'markdown' on storage
rtfContent = rtfContent.replace("editor.storage.markdown.getMarkdown()", "(editor.storage as any).markdown.getMarkdown()");
rtfContent = rtfContent.replace("onChange((editor.storage as any).markdown?.getMarkdown() || '');", "onChange((editor.storage as any).markdown.getMarkdown());");
fs.writeFileSync('src/components/RichTextEditor.tsx', rtfContent);

// Submit.tsx
let submitContent = fs.readFileSync('src/pages/Submit.tsx', 'utf8');
submitContent = submitContent.replace("content: editor.storage.markdown.getMarkdown()", "content: (editor.storage as any).markdown.getMarkdown()");
submitContent = submitContent.replace("editor ? editor.storage.markdown.getMarkdown() : ''", "editor ? (editor.storage as any).markdown.getMarkdown() : ''");
submitContent = submitContent.replace(/status: 'draft'\s*\}\);/g, "});");
fs.writeFileSync('src/pages/Submit.tsx', submitContent);

