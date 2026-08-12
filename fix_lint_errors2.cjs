const fs = require('fs');

let rtfContent = fs.readFileSync('src/components/RichTextEditor.tsx', 'utf8');
rtfContent = rtfContent.replace("onChange(editor.storage.markdown?.getMarkdown() || '');", "onChange((editor.storage as any).markdown.getMarkdown());");
fs.writeFileSync('src/components/RichTextEditor.tsx', rtfContent);

