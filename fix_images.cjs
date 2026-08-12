const fs = require('fs');

const files = [
    'src/pages/Home.tsx',
    'src/pages/Admin.tsx',
    'src/pages/Blog.tsx'
];

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/<img src=\{event\.imageUrl\}/g, "<img src={event.imageUrl || undefined}");
    content = content.replace(/<img src=\{post\.imageUrl\}/g, "<img src={post.imageUrl || undefined}");
    fs.writeFileSync(file, content);
}
