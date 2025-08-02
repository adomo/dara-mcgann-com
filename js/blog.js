// Blog Management System
class BlogManager {
    constructor() {
        this.posts = [];
        this.init();
    }

    async init() {
        await this.loadPosts();
    }

    async loadPosts() {
        try {
            const response = await fetch('/data/posts.json');
            this.posts = await response.json();
        } catch (error) {
            console.error('Error loading posts:', error);
            this.posts = [];
        }
    }

    // Get published posts only (for public blog)
    getPublishedPosts() {
        return this.posts
            .filter(post => post.status === 'published')
            .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
    }

    // Get all posts (for admin)
    getAllPosts() {
        return this.posts.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    }

    // Get drafts only
    getDrafts() {
        return this.posts
            .filter(post => post.status === 'draft')
            .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    }

    // Get featured posts
    getFeaturedPosts() {
        return this.getPublishedPosts().filter(post => post.featured);
    }

    // Get post by slug
    getPostBySlug(slug) {
        return this.posts.find(post => post.slug === slug);
    }

    // Get posts by tag
    getPostsByTag(tag) {
        return this.getPublishedPosts().filter(post => 
            post.tags.includes(tag)
        );
    }

    // Search posts
    searchPosts(query) {
        const searchTerm = query.toLowerCase();
        return this.getPublishedPosts().filter(post =>
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }

    // Format date for display
    formatDate(dateString) {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    // Calculate reading time
    calculateReadingTime(content) {
        const wordsPerMinute = 200;
        const wordCount = content.split(/\s+/).length;
        return Math.ceil(wordCount / wordsPerMinute);
    }

    // Convert markdown to basic HTML (simplified)
    markdownToHtml(markdown) {
        return markdown
            // Headers
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            
            // Bold and italic
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            
            // Code blocks
            .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            
            // Links
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
            
            // Line breaks
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>')
            
            // Wrap in paragraphs
            .replace(/^(?!<[h|p|u|o|l|b])(.+)$/gm, '<p>$1</p>')
            
            // Lists
            .replace(/^\- (.+)$/gm, '<li>$1</li>')
            .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    }

    // Generate post HTML
    generatePostHtml(post) {
        const content = this.markdownToHtml(post.content);
        const publishDate = post.published_at ? this.formatDate(post.published_at) : 'Draft';
        
        return `
            <article class="blog-post">
                <header class="blog-post-header">
                    <h1 class="blog-post-title">${post.title}</h1>
                    <div class="blog-post-meta">
                        <span class="blog-post-date">${publishDate}</span>
                        <span class="blog-post-reading-time">${post.reading_time} min read</span>
                        ${post.status === 'draft' ? '<span class="blog-post-draft">Draft</span>' : ''}
                    </div>
                    <div class="blog-post-tags">
                        ${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
                    </div>
                </header>
                <div class="blog-post-content">
                    ${content}
                </div>
            </article>
        `;
    }

    // Generate post card HTML for listings
    generatePostCardHtml(post) {
        const publishDate = post.published_at ? this.formatDate(post.published_at) : 'Draft';
        
        return `
            <article class="blog-card">
                <div class="blog-card-content">
                    <h3 class="blog-card-title">
                        <a href="/blog/${post.slug}.html">${post.title}</a>
                    </h3>
                    <p class="blog-card-excerpt">${post.excerpt}</p>
                    <div class="blog-card-meta">
                        <span class="blog-card-date">${publishDate}</span>
                        <span class="blog-card-reading-time">${post.reading_time} min read</span>
                        ${post.status === 'draft' ? '<span class="blog-card-draft">Draft</span>' : ''}
                    </div>
                    <div class="blog-card-tags">
                        ${post.tags.slice(0, 3).map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </article>
        `;
    }

    // Admin functions
    async savePost(post) {
        // In a real implementation, this would make an API call
        // For now, we'll simulate saving to localStorage for demo purposes
        const existingIndex = this.posts.findIndex(p => p.id === post.id);
        
        if (existingIndex >= 0) {
            this.posts[existingIndex] = { ...post, updated_at: new Date().toISOString() };
        } else {
            post.id = this.generateId(post.title);
            post.slug = this.generateSlug(post.title);
            post.created_at = new Date().toISOString();
            post.updated_at = new Date().toISOString();
            post.reading_time = this.calculateReadingTime(post.content);
            this.posts.push(post);
        }

        // Save to localStorage for demo
        localStorage.setItem('blog_posts', JSON.stringify(this.posts));
        return post;
    }

    async deletePost(id) {
        this.posts = this.posts.filter(post => post.id !== id);
        localStorage.setItem('blog_posts', JSON.stringify(this.posts));
    }

    async publishPost(id) {
        const post = this.posts.find(p => p.id === id);
        if (post) {
            post.status = 'published';
            post.published_at = new Date().toISOString();
            post.updated_at = new Date().toISOString();
            await this.savePost(post);
        }
    }

    async unpublishPost(id) {
        const post = this.posts.find(p => p.id === id);
        if (post) {
            post.status = 'draft';
            post.published_at = null;
            post.updated_at = new Date().toISOString();
            await this.savePost(post);
        }
    }

    // Utility functions
    generateId(title) {
        return title.toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim('-');
    }

    generateSlug(title) {
        return this.generateId(title);
    }

    // Get all unique tags
    getAllTags() {
        const tagSet = new Set();
        this.getPublishedPosts().forEach(post => {
            post.tags.forEach(tag => tagSet.add(tag));
        });
        return Array.from(tagSet).sort();
    }
}

// Initialize blog manager
const blogManager = new BlogManager();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BlogManager;
}

// Make available globally
window.BlogManager = BlogManager;
window.blogManager = blogManager;