import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Post } from '../types';
import { formatDate, cn } from '../lib/utils';
import { Calendar, User, ArrowLeft, Share2, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'posts'), where('slug', '==', slug), limit(1));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const postData = { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() } as Post;
          setPost(postData);
          
          // Fetch related
          const relatedQ = query(
            collection(db, 'posts'), 
            where('category', '==', postData.category),
            where('status', '==', 'published'),
            limit(3)
          );
          const relatedSnap = await getDocs(relatedQ);
          const fetchedRelated: Post[] = [];
          relatedSnap.forEach(doc => {
            if (doc.id !== postData.id) fetchedRelated.push({ id: doc.id, ...doc.data() } as Post);
          });
          setRelatedPosts(fetchedRelated);
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse">
        <div className="h-4 bg-slate-200 w-24 mb-8 rounded" />
        <div className="h-12 bg-slate-200 w-3/4 mb-6 rounded" />
        <div className="h-6 bg-slate-200 w-1/4 mb-12 rounded" />
        <div className="aspect-video bg-slate-200 rounded-3xl mb-12" />
        <div className="space-y-4">
          <div className="h-4 bg-slate-200 w-full rounded" />
          <div className="h-4 bg-slate-200 w-full rounded" />
          <div className="h-4 bg-slate-200 w-2/3 rounded" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-40 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Post Not Found</h1>
        <p className="text-slate-600 mb-8">The article you're looking for doesn't exist or has been moved.</p>
        <Link to="/blog" className="text-indigo-600 font-bold hover:underline flex items-center justify-center">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <article className="max-w-4xl mx-auto px-4 py-20">
        <Link to="/blog" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-indigo-600 mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Link>

        <header className="mb-12">
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-between border-y border-slate-100 py-6">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 border border-indigo-200">
                <User className="h-6 w-6" />
              </div>
              <div>
                <div className="font-bold text-slate-900">MetricsMule Admin</div>
                <div className="text-sm text-slate-400 flex items-center">
                  <Calendar className="h-3 w-3 mr-1" /> {formatDate(post.createdAt)}
                </div>
              </div>
            </div>
            <button className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:text-indigo-600 transition-all">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </header>

        <div className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl shadow-slate-200">
          <img 
            src={post.imageUrl || `https://picsum.photos/seed/${post.id}/1200/675`} 
            alt={post.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="prose prose-lg prose-indigo max-w-none text-slate-600 leading-relaxed mb-16">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {post.type === 'review' && post.affiliateLink && (
          <div className="bg-indigo-50 rounded-3xl p-8 md:p-12 text-center mb-20 border border-indigo-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to try this tool?</h3>
            <p className="text-slate-600 mb-8 max-w-lg mx-auto">
              We've tested this tool extensively and highly recommend it for your AI marketing workflow.
            </p>
            <a
              href={post.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-1"
            >
              Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <p className="mt-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
              Affiliate Link - We may earn a commission
            </p>
          </div>
        )}

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="border-t border-slate-100 pt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map(rp => (
                <Link key={rp.id} to={`/blog/${rp.slug}`} className="group">
                  <div className="aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100">
                    <img src={rp.imageUrl || `https://picsum.photos/seed/${rp.id}/600/337`} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{rp.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
