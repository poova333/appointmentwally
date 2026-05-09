import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

const blogs = [
  {
    id: 1,
    title: "10 Tips for a Healthy Heart: Expert Advice from Cardiologists",
    excerpt: "Learn the essential habits that can help maintain your cardiovascular health and prevent heart disease.",
    category: "Heart Health",
    date: "Dec 5, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=250&fit=crop",
  },
  {
    id: 2,
    title: "Understanding Mental Health: Breaking the Stigma",
    excerpt: "Mental health is just as important as physical health. Here's what you need to know about taking care of your mind.",
    category: "Mental Health",
    date: "Dec 3, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=400&h=250&fit=crop",
  },
  {
    id: 3,
    title: "The Complete Guide to Seasonal Allergies",
    excerpt: "Everything you need to know about managing seasonal allergies and finding relief from common symptoms.",
    category: "Allergies",
    date: "Dec 1, 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=250&fit=crop",
  },
];

const HealthBlogs = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h2 className="section-title mb-2">Latest Health Blogs</h2>
            <p className="section-subtitle">
              Stay informed with our latest health tips and medical insights.
            </p>
          </div>
          <Link 
            to="/blogs" 
            className="text-primary font-medium hover:underline inline-flex items-center gap-2"
          >
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogs.map((blog) => (
            <Link key={blog.id} to={`/blogs/${blog.id}`} className="card-hover overflow-hidden group">
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span>{blog.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {blog.readTime}
                  </span>
                </div>
                
                <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {blog.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthBlogs;
