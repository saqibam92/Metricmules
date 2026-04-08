import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../../firebase';
import { Post, Prompt } from '../../types';
import { 
  FileText, 
  Sparkles, 
  Users, 
  TrendingUp, 
  Plus, 
  ArrowUpRight,
  Clock,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/utils';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    posts: 0,
    prompts: 0,
    users: 0,
    views: 12540, // Mock for now
  });
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const postsSnap = await getDocs(collection(db, 'posts'));
        const promptsSnap = await getDocs(collection(db, 'prompts'));
        const usersSnap = await getDocs(collection(db, 'users'));
        
        setStats(prev => ({
          ...prev,
          posts: postsSnap.size,
          prompts: promptsSnap.size,
          users: usersSnap.size,
        }));

        const recentQuery = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(5));
        const recentSnap = await getDocs(recentQuery);
        const fetchedRecent: Post[] = [];
        recentSnap.forEach(doc => fetchedRecent.push({ id: doc.id, ...doc.data() } as Post));
        setRecentPosts(fetchedRecent);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { name: 'Total Posts', value: stats.posts, icon: FileText, color: 'bg-blue-500', link: '/admin/posts' },
    { name: 'Total Prompts', value: stats.prompts, icon: Sparkles, color: 'bg-indigo-500', link: '/admin/prompts' },
    { name: 'Total Users', value: stats.users, icon: Users, color: 'bg-emerald-500', link: '/admin/users' },
    { name: 'Monthly Views', value: stats.views.toLocaleString(), icon: TrendingUp, color: 'bg-amber-500', link: '#' },
  ];

  const [isSeeding, setIsSeeding] = useState(false);

  const seedData = async () => {
    setIsSeeding(true);
    try {
      const { addDoc, collection, serverTimestamp } = await import('firebase/firestore');
      
      // Seed Posts
      const posts = [
        {
          title: "How to Use AI to Scale Your Affiliate Business in 2026",
          slug: "scale-affiliate-business-ai-2026",
          content: "Artificial Intelligence is no longer a luxury; it's a necessity for affiliate marketers. In this guide, we explore how to use tools like ChatGPT and Leonardo AI to automate content creation, optimize ad spend, and find high-converting niches faster than ever before.\n\n### Why AI Matters\nAI allows you to process data and generate content at a scale that was previously impossible for solo entrepreneurs.\n\n### Key Tools\n1. **ChatGPT**: For content strategy and copywriting.\n2. **Leonardo AI**: For high-quality, unique visual assets.\n3. **Canva**: For rapid design prototyping.",
          category: "AI Marketing",
          type: "blog",
          status: "published",
          imageUrl: "https://picsum.photos/seed/ai-scale/1200/675",
          authorId: "admin",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        {
          title: "Leonardo AI Review: The Best Midjourney Alternative?",
          slug: "leonardo-ai-review-2026",
          content: "Leonardo AI has taken the world by storm. With its fine-tuned models and user-friendly interface, it's becoming the go-to choice for many digital artists and marketers. But is it really better than Midjourney? We dive deep into the features, pricing, and output quality.\n\n### Features\n- Custom Model Training\n- AI Canvas for Outpainting\n- Rapid Generation Speeds",
          category: "Product Reviews",
          type: "review",
          status: "published",
          affiliateLink: "https://leonardo.ai",
          imageUrl: "https://picsum.photos/seed/leonardo/1200/675",
          authorId: "admin",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }
      ];

      for (const post of posts) {
        await addDoc(collection(db, 'posts'), post);
      }

      // Seed Prompts
      const prompts = [
        {
          title: "High-Converting Product Review Outline",
          promptText: "Act as an expert affiliate marketer. Create a detailed outline for a product review of [PRODUCT NAME]. The outline should include: 1. Catchy Headline, 2. Introduction with a hook, 3. Key Features, 4. Pros & Cons, 5. Personal Experience, 6. Pricing, 7. Final Verdict. Use a persuasive yet honest tone.",
          category: "ChatGPT",
          tags: ["marketing", "affiliate", "writing"],
          authorId: "admin",
          createdAt: serverTimestamp(),
        },
        {
          title: "Photorealistic Interior Design",
          promptText: "A hyper-realistic, cinematic shot of a modern minimalist living room, large floor-to-ceiling windows, soft golden hour sunlight, high-end furniture, neutral color palette, 8k resolution, architectural photography style.",
          category: "Leonardo AI",
          tags: ["art", "interior", "design"],
          authorId: "admin",
          createdAt: serverTimestamp(),
        }
      ];

      for (const prompt of prompts) {
        await addDoc(collection(db, 'prompts'), prompt);
      }

      alert('Data seeded successfully! Refresh the page to see changes.');
      window.location.reload();
    } catch (error) {
      console.error('Error seeding data:', error);
      alert('Error seeding data. Check console for details.');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome back! Here's what's happening with MetricsMule.</p>
        </div>
        <div className="flex space-x-3">
          {stats.posts === 0 && (
            <button
              onClick={seedData}
              disabled={isSeeding}
              className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 disabled:opacity-50"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {isSeeding ? 'Seeding...' : 'Seed Initial Data'}
            </button>
          )}
          <Link
            to="/admin/posts"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Link
            key={stat.name}
            to={stat.link}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-3 rounded-xl text-white", stat.color)}>
                <stat.icon className="h-6 w-6" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-300 group-hover:text-indigo-500 transition-colors" />
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-slate-500">{stat.name}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Recent Content</h2>
            <Link to="/admin/posts" className="text-sm font-bold text-indigo-600 hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-slate-50">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="p-6 animate-pulse flex space-x-4">
                  <div className="h-12 w-12 bg-slate-100 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-slate-100 rounded w-1/2" />
                    <div className="h-3 bg-slate-100 rounded w-1/4" />
                  </div>
                </div>
              ))
            ) : recentPosts.length > 0 ? (
              recentPosts.map((post) => (
                <div key={post.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-xl bg-slate-100 overflow-hidden">
                      <img src={post.imageUrl || `https://picsum.photos/seed/${post.id}/100/100`} alt="" className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 line-clamp-1">{post.title}</h3>
                      <div className="flex items-center text-xs text-slate-400 mt-1">
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase mr-3",
                          post.status === 'published' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                        )}>
                          {post.status}
                        </span>
                        <Clock className="h-3 w-3 mr-1" />
                        {formatDate(post.createdAt)}
                      </div>
                    </div>
                  </div>
                  <Link to={`/admin/posts/edit/${post.id}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-slate-400">No content found.</div>
            )}
          </div>
        </div>

        {/* Quick Actions / Tips */}
        <div className="space-y-6">
          <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
            <h3 className="text-lg font-bold mb-2">Pro Tip</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-4">
              AI-generated images for your blog posts can increase engagement by up to 40%. Try using our Leonardo AI prompts!
            </p>
            <Link to="/admin/prompts" className="inline-flex items-center text-sm font-bold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-all">
              Go to Prompts <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700 group">
                Add New Prompt
                <Plus className="h-4 w-4 text-slate-400 group-hover:text-indigo-600" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700 group">
                Manage Categories
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
