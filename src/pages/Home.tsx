import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Sparkles, Target, BarChart3, MessageSquare, Image as ImageIcon, Copy, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Post, Prompt } from '../types';

export const Home = () => {
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [recentPrompts, setRecentPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch posts
        const postsQuery = query(
          collection(db, 'posts'),
          where('status', '==', 'published'),
          orderBy('createdAt', 'desc'),
          limit(3)
        );
        const postsSnap = await getDocs(postsQuery);
        const fetchedPosts: Post[] = [];
        postsSnap.forEach(doc => fetchedPosts.push({ id: doc.id, ...doc.data() } as Post));
        setRecentPosts(fetchedPosts);

        // Fetch prompts
        const promptsQuery = query(
          collection(db, 'prompts'),
          orderBy('createdAt', 'desc'),
          limit(3)
        );
        const promptsSnap = await getDocs(promptsQuery);
        const fetchedPrompts: Prompt[] = [];
        promptsSnap.forEach(doc => fetchedPrompts.push({ id: doc.id, ...doc.data() } as Prompt));
        setRecentPrompts(fetchedPrompts);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 bg-white">
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-100 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 mb-6">
                <Sparkles className="h-4 w-4 mr-2" />
                The Future of Affiliate Marketing
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                Leverage the Power of <span className="text-indigo-600">AI Marketing</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                Master ChatGPT, Leonardo AI, and Canva to sky-rocket your business. 
                Get access to thousands of high-converting prompts and expert insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/prompts"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-1"
                >
                  Explore Prompts
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/blog"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-slate-200 text-lg font-bold rounded-xl text-slate-700 bg-white hover:bg-slate-50 transition-all"
                >
                  Read the Blog
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why MetricsMule?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide the tools and knowledge you need to succeed in the modern digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Amazing Prompts',
                desc: '10,000+ curated prompts for ChatGPT, Midjourney, and more, updated daily.',
                icon: Zap,
                color: 'bg-amber-100 text-amber-600',
              },
              {
                title: 'ROI Focused',
                desc: 'Every strategy we share is designed to maximize your return on investment.',
                icon: Target,
                color: 'bg-indigo-100 text-indigo-600',
              },
              {
                title: 'Expert Insights',
                desc: 'Learn from industry veterans who have spent thousands of hours mastering AI.',
                icon: BarChart3,
                color: 'bg-emerald-100 text-emerald-600',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center mb-6", feature.color)}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Insights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Recent Insights</h2>
              <p className="text-slate-600">Stay ahead of the curve with our latest articles.</p>
            </div>
            <Link to="/blog" className="text-indigo-600 font-semibold flex items-center hover:underline">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-video bg-slate-100 rounded-2xl mb-4" />
                  <div className="h-6 bg-slate-100 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              ))
            ) : recentPosts.length > 0 ? (
              recentPosts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className="group cursor-pointer">
                  <div className="aspect-video rounded-2xl bg-slate-100 mb-4 overflow-hidden relative">
                    <img 
                      src={post.imageUrl || `https://picsum.photos/seed/${post.id}/800/450`} 
                      alt={post.title} 
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600">
                      {post.category}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 line-clamp-2">
                    {post.content.substring(0, 120)}...
                  </p>
                </Link>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-slate-400">
                No articles published yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Prompts */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Prompts</h2>
              <p className="text-slate-600">Level up your AI game with these top-tier prompts.</p>
            </div>
            <Link to="/prompts" className="text-indigo-600 font-semibold flex items-center hover:underline">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse bg-white p-6 rounded-2xl border border-slate-100">
                  <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
                  <div className="h-20 bg-slate-100 rounded mb-4" />
                  <div className="h-4 bg-slate-200 rounded w-1/4" />
                </div>
              ))
            ) : recentPrompts.length > 0 ? (
              recentPrompts.map((prompt) => (
                <div
                  key={prompt.id}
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
                    <p className="text-sm text-slate-600 line-clamp-3 italic">
                      "{prompt.promptText}"
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {prompt.tags?.slice(0, 3).map(tag => (
                      <span key={tag} className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md uppercase tracking-tight">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-slate-400">
                No prompts added yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join 10,000+ Marketers Getting Ahead
          </h2>
          <p className="text-indigo-100 text-lg mb-10">
            Get weekly AI prompts, marketing strategies, and exclusive deals delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
              Subscribe Free
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
