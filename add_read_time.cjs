const fs = require('fs');

const calcReadTime = "Math.max(1, Math.ceil((post.content || '').trim().split(/\\s+/).length / 200))";

// 1. src/pages/Blog.tsx
let blog = fs.readFileSync('src/pages/Blog.tsx', 'utf8');
blog = blog.replace(
  /<span className="text-\[10px\] text-slate-600 uppercase tracking-widest">\{format\(new Date\(post\.publishedAt \|\| post\.createdAt\), 'MMM dd, yyyy'\)\}<\/span>/,
  `<div className="flex items-center gap-3 text-[10px] text-slate-600 uppercase tracking-widest">
                      <span>{format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{${calcReadTime}} min read</span>
                    </div>`
);
fs.writeFileSync('src/pages/Blog.tsx', blog);

// 2. src/pages/Home.tsx
let home = fs.readFileSync('src/pages/Home.tsx', 'utf8');
home = home.replace(
  /<div className="opacity-70">\{format\(new Date\(post\.publishedAt \|\| post\.createdAt\), 'MMM dd, yyyy'\)\}<\/div>/g,
  `<div className="flex items-center gap-2 opacity-70">
                      <span>{format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                      <span>{${calcReadTime}} min read</span>
                    </div>`
);
fs.writeFileSync('src/pages/Home.tsx', home);

// 3. src/pages/BlogPostView.tsx
let view = fs.readFileSync('src/pages/BlogPostView.tsx', 'utf8');
view = view.replace(
  /<div className="text-white font-bold mb-1">\{format\(new Date\(post\.publishedAt \|\| post\.createdAt\), 'MMM dd, yyyy'\)\}<\/div>/,
  `<div className="flex items-center sm:justify-end gap-3 text-white font-bold mb-1">
                <span>{format(new Date(post.publishedAt || post.createdAt), 'MMM dd, yyyy')}</span>
                <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                <span>{${calcReadTime}} min read</span>
              </div>`
);
fs.writeFileSync('src/pages/BlogPostView.tsx', view);

