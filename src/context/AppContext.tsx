import React, { createContext, useContext, useEffect, useState } from 'react';
import { BlogPost, Event, Resource } from '../types';
import { resolveDepartment } from '../utils/departments';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  posts: BlogPost[];
  events: Event[];
  resources: Resource[];
  addPost: (post: Omit<BlogPost, 'id' | 'createdAt' | 'status'>) => void;
  updatePostStatus: (id: string, status: BlogPost['status']) => void;
  updatePostTags: (id: string, tags: string[]) => void;
  updatePost: (id: string, post: Partial<BlogPost>) => void;
  deletePost: (id: string) => void;
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  addResource: (resource: Omit<Resource, 'id' | 'addedAt'>) => void;
  updateResource: (id: string, resource: Partial<Resource>) => void;
  deleteResource: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Ontology of Artificial Intelligence',
    content: 'In recent years, the rapid advancement of artificial intelligence has reignited classical philosophical debates concerning consciousness and being. Are these systems merely complex syntactic engines, or do they possess a nascent form of semantics? This essay explores the dialectical relationship between human cognition and algorithmic processing...\n\n![Mind and Machine](https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800)\n\nWe must consider whether an algorithm can truly *understand* or if it merely correlates symbols.',
    author: { name: 'Ahmet Yılmaz', bilkentId: '22100000', department: 'Philosophy' },
    status: 'published',
    tags: ['AI', 'Ontology', 'Metaphysics'],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    publishedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '2',
    title: 'Dialectics in the Digital Age',
    content: 'Hegelian dialectics provides a robust framework for understanding the contradictions inherent in digital societies. The thesis of total connectivity meets its antithesis in profound alienation. The synthesis, yet to be fully realized, requires a radical reimagining of our relationship with technology...',
    author: { name: 'Elif Kaya', bilkentId: '22000000', department: 'International Relations' },
    status: 'published',
    tags: ['Dialectics', 'Digital Society', 'Hegel'],
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    publishedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '3',
    title: 'Cybernetics and Control',
    content: 'Wiener\'s cybernetics emerged as a science of control and communication in the animal and the machine. Today, these control mechanisms are embedded in the very fabric of our social lives. This submission questions the ethics of automated control systems...',
    author: { name: 'Can Demir', bilkentId: '22200000', department: 'Computer Engineering' },
    status: 'pending',
    tags: ['Cybernetics', 'Ethics'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'The Post-Structuralist critique of Web3',
    content: 'Is blockchain truly decentralized, or merely a reinvention of centralized capital structures encoded as unalterable truth?',
    author: { name: 'Zeynep Akman', bilkentId: '21900000', department: 'Political Science and Public Administration' },
    status: 'rejected',
    tags: ['Web3', 'Capitalism'],
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
  }
];

const initialEvents: Event[] = [
  {
    id: '1',
    title: 'Symposium: The Future of Cybernetics',
    description: 'Join us for a cross-disciplinary discussion on the intersection of philosophy, engineering, and sociology in the age of intelligent machines. Guest speakers from various departments.',
    date: new Date(Date.now() + 86400000 * 7).toISOString(),
    location: 'Bilkent EE Building, Room 01',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '2',
    title: 'Reading Group: "The Question Concerning Technology"',
    description: 'A deep dive into Heidegger\'s seminal essay. We will discuss the essence of technology and its framing of human existence.',
    date: new Date(Date.now() + 86400000 * 14).toISOString(),
    location: 'Student Union Building, Room 204',
    imageUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600'
  }
];

const initialResources: Resource[] = [
  {
    id: '1',
    title: 'The Human Use of Human Beings',
    author: 'Norbert Wiener',
    url: '#',
    type: 'pdf',
    tags: ['Cybernetics', 'Foundational'],
    addedAt: new Date(Date.now() - 86400000 * 30).toISOString()
  },
  {
    id: '2',
    title: 'Phenomenology of Spirit (Selections)',
    author: 'G.W.F. Hegel',
    url: '#',
    type: 'pdf',
    tags: ['Dialectics', 'Reading Group'],
    addedAt: new Date(Date.now() - 86400000 * 45).toISOString()
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === 'dark') document.documentElement.classList.add('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }

    const savedPosts = localStorage.getItem('posts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts(initialPosts);
      localStorage.setItem('posts', JSON.stringify(initialPosts));
    }

    const savedEvents = localStorage.getItem('events');
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    } else {
      setEvents(initialEvents);
      localStorage.setItem('events', JSON.stringify(initialEvents));
    }

    const savedResources = localStorage.getItem('resources');
    if (savedResources) {
      setResources(JSON.parse(savedResources));
    } else {
      setResources(initialResources);
      localStorage.setItem('resources', JSON.stringify(initialResources));
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const addPost = (post: Omit<BlogPost, 'id' | 'createdAt' | 'status'>) => {
    const resolvedDepartment = resolveDepartment(post.author.department);
    if (!resolvedDepartment) return;

    const newPost: BlogPost = {
      ...post,
      author: {
        ...post.author,
        department: resolvedDepartment,
      },
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    const updated = [newPost, ...posts];
    setPosts(updated);
    localStorage.setItem('posts', JSON.stringify(updated));
  };

  const updatePostStatus = (id: string, status: BlogPost['status']) => {
    const updated = posts.map(p => {
      if (p.id === id) {
        return { ...p, status, publishedAt: status === 'published' ? new Date().toISOString() : p.publishedAt };
      }
      return p;
    });
    setPosts(updated);
    localStorage.setItem('posts', JSON.stringify(updated));
  };

  const updatePostTags = (id: string, tags: string[]) => {
    const updated = posts.map(p => p.id === id ? { ...p, tags } : p);
    setPosts(updated);
    localStorage.setItem('posts', JSON.stringify(updated));
  };

  const updatePost = (id: string, updates: Partial<BlogPost>) => {
    const updated = posts.map(p => p.id === id ? { ...p, ...updates } : p);
    setPosts(updated);
    localStorage.setItem('posts', JSON.stringify(updated));
  };

  const deletePost = (id: string) => {
    const updated = posts.filter(p => p.id !== id);
    setPosts(updated);
    localStorage.setItem('posts', JSON.stringify(updated));
  };

  const addEvent = (event: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...event,
      id: Math.random().toString(36).substr(2, 9)
    };
    const updated = [...events, newEvent].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    setEvents(updated);
    localStorage.setItem('events', JSON.stringify(updated));
  };

  const updateEvent = (id: string, updates: Partial<Event>) => {
    const updated = events.map(e => e.id === id ? { ...e, ...updates } : e);
    setEvents(updated);
    localStorage.setItem('events', JSON.stringify(updated));
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter(e => e.id !== id);
    setEvents(updated);
    localStorage.setItem('events', JSON.stringify(updated));
  };

  const addResource = (resource: Omit<Resource, 'id' | 'addedAt'>) => {
    const newResource: Resource = {
      ...resource,
      id: Math.random().toString(36).substr(2, 9),
      addedAt: new Date().toISOString()
    };
    const updated = [newResource, ...resources];
    setResources(updated);
    localStorage.setItem('resources', JSON.stringify(updated));
  };

  const updateResource = (id: string, updates: Partial<Resource>) => {
    const updated = resources.map(r => r.id === id ? { ...r, ...updates } : r);
    setResources(updated);
    localStorage.setItem('resources', JSON.stringify(updated));
  };

  const deleteResource = (id: string) => {
    const updated = resources.filter(r => r.id !== id);
    setResources(updated);
    localStorage.setItem('resources', JSON.stringify(updated));
  };

  return (
    <AppContext.Provider value={{
      theme, toggleTheme, posts, events, resources, addPost, updatePostStatus, updatePostTags, updatePost, deletePost, addEvent, updateEvent, deleteEvent, addResource, updateResource, deleteResource
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
