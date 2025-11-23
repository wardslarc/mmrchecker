import { useState } from 'react';
import { BlogPost } from '../../types/blog';
import { blogPosts } from '../../data/blogposts';

export default function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog-section" className="py-12 bg-background border-t">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-foreground mb-2">MMR Research & Strategy Blog</h2>
        <p className="text-muted-foreground mb-8">Evidence-based insights and practical climbing strategies</p>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} onSelect={setSelectedPost} />
          ))}
        </div>

        {/* Blog Modal */}
        {selectedPost && (
          <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </div>
    </section>
  );
}

function BlogCard({ post, onSelect }: { post: BlogPost; onSelect: (post: BlogPost) => void }) {
  return (
    <article 
      className="bg-card rounded-lg shadow-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px] cursor-pointer"
      onClick={() => onSelect(post)}
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded">
            {post.readTime}
          </span>
          <span className="text-xs text-muted-foreground">{post.date}</span>
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-3 leading-tight">
          {post.title}
        </h3>
        
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {post.excerpt}
        </p>
        
        {/* Research Citations Preview */}
        {post.researchCitations && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-foreground mb-2">Research Based On:</h4>
            <div className="space-y-2">
              {post.researchCitations.slice(0, 1).map((citation, index) => (
                <div key={index} className="text-xs text-muted-foreground bg-muted p-2 rounded">
                  <div className="font-medium">{citation.authors}</div>
                  <div className="italic">{citation.title}</div>
                  <div>{citation.publication} ({citation.year})</div>
                </div>
              ))}
              {post.researchCitations.length > 1 && (
                <div className="text-xs text-primary font-medium">
                  +{post.researchCitations.length - 1} more research sources
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Practical Tips Preview */}
        {post.practicalTips && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-foreground mb-2">Key Strategies:</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              {post.practicalTips.slice(0, 2).map((tip, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>{tip}</span>
                </li>
              ))}
              {post.practicalTips.length > 2 && (
                <li className="text-primary font-medium">
                  +{post.practicalTips.length - 2} more strategies
                </li>
              )}
            </ul>
          </div>
        )}
        
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-xs bg-primary/10 text-primary px-2 py-1 rounded capitalize"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="text-sm text-muted-foreground border-t pt-3">
          By {post.author}
        </div>
      </div>
    </article>
  );
}

function BlogModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">{post.title}</h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>By {post.author}</span>
                <span>•</span>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full capitalize"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Content */}
          <div 
            className="prose prose-invert max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Research Citations */}
          {post.researchCitations && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">Research Citations</h3>
              <div className="space-y-4">
                {post.researchCitations.map((citation, index) => (
                  <div key={index} className="bg-muted p-4 rounded-lg border border-border">
                    <div className="font-semibold text-foreground">{citation.authors}</div>
                    <div className="italic text-foreground mb-2">{citation.title}</div>
                    <div className="text-sm text-muted-foreground mb-3">
                      {citation.publication} ({citation.year})
                      {citation.url && (
                        <a 
                          href={citation.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline ml-2"
                        >
                          View Source
                        </a>
                      )}
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {citation.keyFindings.map((finding, findingIndex) => (
                        <li key={findingIndex} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {finding}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Practical Tips */}
          {post.practicalTips && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Practical Strategies</h3>
              <ul className="space-y-3">
                {post.practicalTips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary font-semibold mr-3 mt-1">{index + 1}.</span>
                    <span className="text-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}