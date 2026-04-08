import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Prompt } from '../types';
import { motion } from 'framer-motion';
import { Search, Copy, Check, Sparkles, Zap, Image as ImageIcon, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

export const Prompts = () => {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [category, setCategory] = useState('All');

  const categories = ['All', 'ChatGPT', 'Midjourney', 'Leonardo AI', 'Marketing', 'Writing'];

  useEffect(() => {
    const fetchPrompts = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'prompts'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedPrompts: Prompt[] = [];
        querySnapshot.forEach((doc) => {
          fetchedPrompts.push({ id: doc.id, ...doc.data() } as Prompt);
        });
        setPrompts(fetchedPrompts);
      } catch (error) {
        console.error('Error fetching prompts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrompts();
  }, []);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPrompts = category === 'All' 
    ? prompts 
    : prompts.filter(p => p.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">AI Prompt Library</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Unlock the full potential of AI with our curated library of high-converting prompts.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                category === cat 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" 
                  : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search prompts..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse bg-white p-6 rounded-2xl border border-slate-100">
              <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
              <div className="h-20 bg-slate-100 rounded mb-4" />
              <div className="h-4 bg-slate-200 rounded w-1/4" />
            </div>
          ))}
        </div>
      ) : filteredPrompts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrompts.map((prompt, i) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  {prompt.category === 'ChatGPT' ? (
                    <MessageSquare className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <ImageIcon className="h-5 w-5 text-indigo-500" />
                  )}
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{prompt.category}</span>
                </div>
                <button
                  onClick={() => handleCopy(prompt.id, prompt.promptText)}
                  className={cn(
                    "p-2 rounded-lg transition-all",
                    copiedId === prompt.id ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                  )}
                >
                  {copiedId === prompt.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {prompt.title}
              </h3>
              
              <div className="bg-slate-50 rounded-xl p-4 mb-4 flex-1">
                <p className="text-sm text-slate-600 line-clamp-4 italic">
                  "{prompt.promptText}"
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {prompt.tags?.map(tag => (
                  <span key={tag} className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md uppercase tracking-tight">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <Sparkles className="h-12 w-12 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500 text-lg">No prompts found in this category.</p>
        </div>
      )}
    </div>
  );
};
