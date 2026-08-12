const fs = require('fs');

let blogContent = fs.readFileSync('src/pages/Blog.tsx', 'utf8');
if (!blogContent.includes("import Markdown")) {
    blogContent = blogContent.replace("import { motion", "import Markdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';\nimport rehypeRaw from 'rehype-raw';\nimport { motion");
    fs.writeFileSync('src/pages/Blog.tsx', blogContent);
}

let homeContent = fs.readFileSync('src/pages/Home.tsx', 'utf8');
if (!homeContent.includes("import Markdown")) {
    homeContent = homeContent.replace("import { motion", "import Markdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';\nimport rehypeRaw from 'rehype-raw';\nimport { motion");
    fs.writeFileSync('src/pages/Home.tsx', homeContent);
}

